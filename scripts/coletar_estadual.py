#!/usr/bin/env python3
"""Indexa convênios públicos SIGCON que mencionam Campo Verde."""
import json, re, sys, time, unicodedata
from urllib.error import HTTPError, URLError
from datetime import datetime, timezone
from pathlib import Path
from urllib.parse import urlencode
from urllib.request import Request, urlopen

PORTAL="https://transparencia.cge.mt.gov.br"
API="https://transparencia-api.cge.mt.gov.br"
FIELDS=("conv_id","conv_numero","conv_ent_concede","conv_ent_prop","conv_objeto",
        "conv_numr_processo","conv_numr_protocolo_sigadoc","valor_concedente",
        "valor_contrapartida","valor_total","conv_dt_inicio","conv_vigencia_fim",
        "parlamentar_nome")
def normalize(value):
    return ''.join(c for c in unicodedata.normalize("NFKD",str(value or "")) if not unicodedata.combining(c)).upper()
def read(url,headers=None):
    data=None
    for attempt in range(3):
        try:
            with urlopen(Request(url,headers=headers or {"User-Agent":"BRF-CampoVerde/1.0"}),timeout=90) as response:
                if response.status!=200: raise ValueError("Resposta HTTP inesperada")
                data=response.read(15000001)
            break
        except (HTTPError, URLError, TimeoutError) as exc:
            if isinstance(exc, HTTPError) and exc.code < 500: raise
            if attempt == 2: raise
            time.sleep(2*(attempt+1))
    if len(data)>15000000: raise ValueError("Resposta acima do limite")
    return data
def main():
    html=read(PORTAL+"/convenios").decode("utf-8")
    match=re.search(r'<script[^>]+src="(/assets/[^"]+\.js)"',html)
    if not match: raise ValueError("Configuração do portal estadual não reconhecida")
    source=read(PORTAL+match.group(1)).decode("utf-8")
    key=re.search(r'"X-API-Key":typeof import\.meta<"u"&&"([^"]+)"',source)
    if not key: raise ValueError("Configuração pública de acesso alterada")
    headers={"User-Agent":"BRF-CampoVerde/1.0","Accept":"application/json","Origin":PORTAL,"X-API-Key":key.group(1)}
    def get(path,params=None):
        url=API+path+("?"+urlencode(params) if params else "")
        return json.loads(read(url,headers))
    root="/api/v1/sigcon/convenios/"
    years=get(root+"anos")
    if not isinstance(years,list) or not years or not all(isinstance(y,int) for y in years): raise ValueError("Lista de exercícios inválida")
    # Exercícios mais antigos estão sujeitos a falhas de consulta no portal.
    # A limitação é explicitada na interface e não representa cobertura integral.
    years=[y for y in years if y >= 2019]
    if not years: raise ValueError("Nenhum exercício desde 2019 disponível")
    found={}; total_pages=0
    for year in sorted(set(years),reverse=True):
        print("Consultando exercício",year,flush=True)
        total_obj=get(root+"total",{"ano":year,"search":"CAMPO VERDE"})
        if not isinstance(total_obj,list) or len(total_obj)!=1 or not isinstance(total_obj[0].get("total"),int): raise ValueError("Total inválido para o exercício")
        total=total_obj[0]["total"]
        if total<0 or total>100000: raise ValueError("Quantidade inesperada no exercício")
        offset=0; seen=set()
        while offset<total:
            rows=get(root+"listagem",{"ano":year,"search":"CAMPO VERDE","limit":250,"offset":offset})
            total_pages+=1
            if not isinstance(rows,list) or not rows or len(rows)>250: raise ValueError("Página inválida ou incompleta")
            for row in rows:
                rid=row.get("conv_id")
                if not rid or rid in seen: raise ValueError("Convênio repetido ou sem identificador na paginação")
                seen.add(rid)
                prop=normalize(row.get("conv_ent_prop"))
                obj=normalize(row.get("conv_objeto"))
                if "CAMPO VERDE" in prop or "CAMPO VERDE" in obj:
                    item={k:row.get(k) for k in FIELDS}
                    item["vinculo"]="Prefeitura de Campo Verde" if re.search(r'\bPREFEITURA MUNICIPAL DE CAMPO VERDE\b',prop) else "Menção a Campo Verde — abrangência a confirmar"
                    item["exercicio"]=year
                    if rid not in found: found[rid]=item
            offset+=len(rows)
        if len(seen)!=total: raise ValueError("Paginação não coincide com o total")
    result={"fonte":PORTAL+"/convenios","consultado_em":datetime.now(timezone.utc).isoformat(),
      "exercicios":sorted(set(years)),
      "cobertura":"Busca textual por Campo Verde no portal SIGCON a partir de 2019, filtrada novamente no proponente ou objeto. Menção não comprova que todo o valor beneficie Campo Verde; não cobre todos os repasses estaduais. Confirme valores e situação no portal.",
      "total":len(found),"registros":sorted(found.values(),key=lambda x:(x.get("exercicio") or 0,x.get("conv_id") or 0),reverse=True)}
    dest=Path("dados/convenios-estaduais.json");dest.parent.mkdir(exist_ok=True)
    tmp=dest.with_suffix(".tmp");tmp.write_text(json.dumps(result,ensure_ascii=False,indent=2)+"\n",encoding="utf-8");tmp.replace(dest)
    print("Exercícios:",len(years),"Páginas:",total_pages,"Registros relacionados:",len(found))
if __name__=="__main__":
    try: main()
    except Exception as exc:
        print("ERRO: coleta estadual não substituiu a base anterior:",exc,file=sys.stderr)
        sys.exit(1)
