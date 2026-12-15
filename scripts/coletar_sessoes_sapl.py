#!/usr/bin/env python3
"""Consulta sessões realizadas no SAPL, sem inferir resultados de votações."""
import json, sys
from datetime import datetime, timezone
from pathlib import Path
from urllib.request import Request, urlopen
from urllib.parse import urlencode
BASE="https://sapl.campoverde.mt.leg.br"

from html.parser import HTMLParser
import re

class TabelasSAPL(HTMLParser):
    def __init__(self):
        super().__init__()
        self.tabelas=[]; self.tabela=None; self.linha=None; self.celula=None
    def handle_starttag(self, tag, attrs):
        if tag == "table" and self.tabela is None: self.tabela=[]
        elif tag == "tr" and self.tabela is not None: self.linha=[]
        elif tag in ("td","th") and self.linha is not None: self.celula=[]
        elif tag in ("br","p") and self.celula is not None: self.celula.append(" ")
    def handle_data(self, data):
        if self.celula is not None: self.celula.append(data)
    def handle_endtag(self, tag):
        if tag in ("td","th") and self.celula is not None:
            self.linha.append(" ".join("".join(self.celula).split())); self.celula=None
        elif tag == "tr" and self.linha is not None:
            if self.linha: self.tabela.append(self.linha)
            self.linha=None
        elif tag == "table" and self.tabela is not None:
            self.tabelas.append(self.tabela); self.tabela=None

def materias_ordem(sessao_id):
    url=BASE+"/sessao/"+str(sessao_id)+"/ordemdia"
    with urlopen(Request(url,headers={"User-Agent":"BRF-CampoVerde/1.0","Accept":"text/html"}),timeout=45) as response:
        html=response.read().decode("utf-8",errors="replace")
    parser=TabelasSAPL(); parser.feed(html)
    saida=[]
    for tabela in parser.tabelas:
        if not tabela: continue
        cab=" ".join(tabela[0]).lower()
        if "matéria" not in cab and "materia" not in cab: continue
        if "ementa" not in cab: continue
        cabecalhos=[col.lower() for col in tabela[0]]
        indice_materia=next((i for i,x in enumerate(cabecalhos) if "matéria" in x or "materia" in x),None)
        indice_ementa=next((i for i,x in enumerate(cabecalhos) if "ementa" in x),None)
        if indice_materia is None or indice_ementa is None: continue
        for cols in tabela[1:]:
            if len(cols)<=max(indice_materia,indice_ementa): continue
            titulo=re.split(r"\s+(?:Processo|Autor|Protocolo|Turno):",cols[indice_materia],maxsplit=1)[0].strip()
            texto=cols[indice_ementa].strip()
            if len(titulo)<4 or len(texto)<12: continue
            saida.append({"titulo":titulo,"ementa":texto})
    return saida

def coletar():
    rows=[]; page=1; pages=None; total=None
    while pages is None or page<=pages:
        url=BASE+"/api/sessao/sessaoplenaria/?"+urlencode({"page":page})
        with urlopen(Request(url,headers={"User-Agent":"BRF-CampoVerde/1.0","Accept":"application/json"}),timeout=45) as response:
            data=json.load(response)
        p=data["pagination"]; entries=data["results"]
        if not isinstance(entries,list) or not isinstance(p["total_pages"],int) or p["total_pages"]<1: raise ValueError("Resposta SAPL inválida")
        if pages is None: pages=p["total_pages"]; total=p["total_entries"]
        if pages!=p["total_pages"] or total!=p["total_entries"]: raise ValueError("Paginação mudou durante coleta")
        rows.extend(entries); page+=1
    if len(rows)!=total or len({r["id"] for r in rows})!=total: raise ValueError("Sessões incompletas ou duplicadas")
    today=datetime.now(timezone.utc).date().isoformat()
    realizadas=[r for r in rows if r.get("data_inicio") and r["data_inicio"]<=today and r.get("iniciada")]
    realizadas.sort(key=lambda r:(r["data_inicio"],r.get("hora_inicio") or "",r["id"]),reverse=True)
    if len(realizadas)<3: raise ValueError("Menos de três sessões realizadas")
    try:
        anterior=json.loads(Path("dados/sessoes-sapl.json").read_text(encoding="utf-8"))
        anteriores={x["id"]:x for x in anterior.get("sessoes",[])}
    except (OSError,ValueError,KeyError,TypeError):
        anteriores={}
    result={"fonte":BASE+"/api/sessao/sessaoplenaria/","consultado_em":datetime.now(timezone.utc).isoformat(),"sessoes":[]}
    for r in realizadas[:3]:
        item={"id":r["id"],"nome":r["__str__"],"data":r["data_inicio"],"hora":r.get("hora_inicio"),"ata":r.get("upload_ata"),"pauta":r.get("upload_pauta"),"finalizada":r.get("finalizada")}
        try:
            materias=materias_ordem(r["id"])
            if not materias: raise ValueError("nenhuma matéria identificada; fonte vazia ou formato alterado")
            item["materias"]=materias
            item["materias_consultado_em"]=datetime.now(timezone.utc).isoformat()
            item["materias_status"]="atualizado"
        except Exception as exc:
            print("Aviso: ordem do dia indisponível para",r["id"],":",exc,file=sys.stderr)
            anterior_item=anteriores.get(r["id"],{})
            item["materias"]=anterior_item.get("materias",[])
            item["materias_consultado_em"]=anterior_item.get("materias_consultado_em")
            item["materias_status"]="ultima_consulta_falhou"
        result["sessoes"].append(item)
    dest=Path("dados/sessoes-sapl.json"); dest.parent.mkdir(exist_ok=True); tmp=dest.with_suffix(".tmp");tmp.write_text(json.dumps(result,ensure_ascii=False,indent=2)+"\n",encoding="utf-8");tmp.replace(dest)
    print("Sessões verificadas:",len(rows),"Selecionadas:",[r["id"] for r in result["sessoes"]])
if __name__=="__main__":
    try: coletar()
    except Exception as exc: print("ERRO: preservada base anterior:",exc,file=sys.stderr);sys.exit(1)
