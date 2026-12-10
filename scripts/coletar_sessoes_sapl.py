#!/usr/bin/env python3
"""Consulta sessões realizadas no SAPL, sem inferir resultados de votações."""
import json, sys
from datetime import datetime, timezone
from pathlib import Path
from urllib.request import Request, urlopen
from urllib.parse import urlencode
BASE="https://sapl.campoverde.mt.leg.br"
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
    result={"fonte":BASE+"/api/sessao/sessaoplenaria/","consultado_em":datetime.now(timezone.utc).isoformat(),"sessoes":[]}
    for r in realizadas[:3]:
        result["sessoes"].append({"id":r["id"],"nome":r["__str__"],"data":r["data_inicio"],"hora":r.get("hora_inicio"),"ata":r.get("upload_ata"),"pauta":r.get("upload_pauta"),"finalizada":r.get("finalizada")})
    dest=Path("dados/sessoes-sapl.json"); dest.parent.mkdir(exist_ok=True); tmp=dest.with_suffix(".tmp");tmp.write_text(json.dumps(result,ensure_ascii=False,indent=2)+"\n",encoding="utf-8");tmp.replace(dest)
    print("Sessões verificadas:",len(rows),"Selecionadas:",[r["id"] for r in result["sessoes"]])
if __name__=="__main__":
    try: coletar()
    except Exception as exc: print("ERRO: preservada base anterior:",exc,file=sys.stderr);sys.exit(1)
