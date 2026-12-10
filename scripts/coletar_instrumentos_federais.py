#!/usr/bin/env python3
"""Relaciona propostas do município a instrumentos federais sem inferir pagamento."""
import json, sys, time
from concurrent.futures import ThreadPoolExecutor
from datetime import datetime,timezone
from pathlib import Path
from urllib.parse import urlencode
from urllib.request import Request,urlopen
BASE='https://api-publica.transferegov.gestao.gov.br/discricionarias/instrumento'
FIELDS=('id_proposta','nr_convenio','sit_convenio','ind_assinado','dia_assin_conv','dia_inic_vigenc_conv','dia_fim_vigenc_conv','vl_global_conv','vl_repasse_conv','vl_desembolsado_conv','vl_empenhado_conv')

def consultar(pid):
    page=1; pages=None; total=None; rows=[]
    while pages is None or page<=pages:
        url=BASE+'?'+urlencode({'id_proposta':pid,'pagina':page,'tamanho_da_pagina':100})
        for i in range(3):
            try:
                with urlopen(Request(url,headers={'Accept':'application/json','User-Agent':'BRF-CampoVerde/1.0'}),timeout=60) as r: d=json.load(r)
                break
            except (OSError,TimeoutError):
                if i==2: raise
                time.sleep(2*(i+1))
        n=d.get('total_items'); p=d.get('total_pages'); data=d.get('data')
        if not isinstance(n,int) or not isinstance(p,int) or not isinstance(data,list) or p>1000 or n<0 or d.get('page_number')!=page: raise ValueError('Paginação inválida para proposta '+str(pid))
        if total is None: total=n; pages=p
        if n!=total or p!=pages: raise ValueError('Total mudou durante consulta')
        for row in data:
            if str(row.get('id_proposta'))!=str(pid) or not row.get('nr_convenio'): raise ValueError('Instrumento sem vínculo verificável')
            rows.append({k:row.get(k) for k in FIELDS})
        if not data and page<pages: raise ValueError('Página vazia')
        page+=1
    if len(rows)!=total: raise ValueError('Dados incompletos')
    return rows

def coletar():
    src=json.loads(Path('dados/propostas-federais.json').read_text(encoding='utf8'))
    fontes=[f for f in src['fontes'] if f['modulo']=='discricionarias']
    if len(fontes)!=1 or len(fontes[0]['registros'])!=fontes[0]['total']: raise ValueError('Base de propostas incompleta')
    records=fontes[0]['registros']; ids=[x['id_proposta'] for x in records]
    if len(set(ids))!=len(ids) or not ids: raise ValueError('Identificadores inválidos')
    with ThreadPoolExecutor(max_workers=4) as pool: batches=list(pool.map(consultar,ids))
    instruments=[x for batch in batches for x in batch]
    keys=[str(x['nr_convenio']) for x in instruments]
    if len(set(keys))!=len(keys): raise ValueError('Convênio repetido ou compartilhado requer revisão')
    doc={'fonte':BASE,'consultado_em':datetime.now(timezone.utc).isoformat(),'propostas_consultadas_em':src['consultado_em'],'total_propostas':len(ids),'total_instrumentos':len(instruments),'cobertura':'Instrumentos vinculados às propostas discricionárias identificadas pelo município. Não abrange todos os repasses, pagamentos ou fontes. Valores de desembolso refletem a situação publicada pelo Transferegov e podem diferir de valores pagos a fornecedores.','registros':instruments}
    dest=Path('dados/instrumentos-federais.json');temp=dest.with_suffix('.tmp');temp.write_text(json.dumps(doc,ensure_ascii=False,indent=2)+'\n',encoding='utf8');temp.replace(dest)
    print('Propostas consultadas:',len(ids),'instrumentos:',len(instruments))
if __name__=='__main__':
    try:coletar()
    except Exception as e:print('ERRO: preservados os dados anteriores:',e,file=sys.stderr);sys.exit(1)
