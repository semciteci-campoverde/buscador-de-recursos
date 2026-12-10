#!/usr/bin/env python3
"""Indexa propostas federais localizadas em Campo Verde, sem chamá-las de repasses."""
import json, sys, time
from datetime import datetime, timezone
from pathlib import Path
from urllib.request import urlopen, Request
from urllib.parse import urlencode
BASE='https://api-publica.transferegov.gestao.gov.br'
IBGE='5102678'
SOURCES=[
 ('discricionarias','/discricionarias/propostas','cod_munic_ibge',('id_proposta','nr_proposta','ano_proposta','nm_proponente','desc_orgao','modalidade','sit_proposta','objeto_proposta','vl_global_prop','vl_repasse_prop','vl_contrapartida_prop','dia_proposta')),
 ('parcerias','/parcerias/proposta','cd_ibge_recebedor',('id_proposta','id_programa','nm_ente_recebedor','nm_unidade_gestora','ds_objeto','situacao_proposta','nr_vlr_total','dt_proposta','ano_proposta'))
]
def get(url):
    for attempt in range(3):
        try:
            with urlopen(Request(url,headers={'User-Agent':'BRF-CampoVerde/1.0','Accept':'application/json'}),timeout=80) as response: return json.load(response)
        except Exception:
            if attempt==2: raise
            time.sleep(2*(attempt+1))
def coletar():
    output=[]
    for source,path,param,fields in SOURCES:
        rows=[]; expected=None; pages=None; seen=set(); page=1
        while pages is None or page<=pages:
            url=BASE+path+'?'+urlencode({param:IBGE,'pagina':page,'tamanho_da_pagina':100})
            result=get(url)
            if not isinstance(result,dict) or not isinstance(result.get('data'),list): raise ValueError('Resposta inválida: '+source)
            count=result.get('total_items'); n=result.get('total_pages')
            if not isinstance(count,int) or not isinstance(n,int) or count<0 or n>10000: raise ValueError('Paginação inválida')
            if expected is None: expected=count; pages=n
            if count!=expected or n!=pages: raise ValueError('Total alterado durante a consulta')
            if result.get('page_number')!=page: raise ValueError('Página inesperada')
            for row in result['data']:
                rid=row.get('id_proposta')
                if rid is None or str(rid) in seen: raise ValueError('Proposta duplicada ou sem identificador')
                seen.add(str(rid)); rows.append({k:row.get(k) for k in fields})
            page+=1
        if len(rows)!=expected: raise ValueError('Coleta incompleta: '+source)
        output.append({'fonte':BASE+path,'modulo':source,'total':expected,'registros':rows})
    result={'consultado_em':datetime.now(timezone.utc).isoformat(),'municipio':'Campo Verde - MT','ibge':IBGE,'cobertura':'Propostas identificadas pelo código IBGE do proponente ou recebedor nos módulos federais. Proposta, valor previsto ou cadastro não comprovam celebração ou pagamento. Não abrange todas as fontes ou repasses.','fontes':output}
    dest=Path('dados/propostas-federais.json');dest.parent.mkdir(exist_ok=True);tmp=dest.with_suffix('.tmp');tmp.write_text(json.dumps(result,ensure_ascii=False,indent=2)+'\n',encoding='utf-8');tmp.replace(dest)
    print('Propostas por módulo:',[(x['modulo'],x['total']) for x in output])
if __name__=='__main__':
    try: coletar()
    except Exception as exc: print('ERRO: base anterior preservada:',exc,file=sys.stderr);sys.exit(1)
