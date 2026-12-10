#!/usr/bin/env python3
"""Indexa decretos de cidadania pela ementa oficial, sem inventar nomes."""
import json,sys,unicodedata,time
from datetime import datetime,timezone
from pathlib import Path
from urllib.request import Request,urlopen
BASE='https://sapl.campoverde.mt.leg.br'
def norm(s):return ''.join(c for c in unicodedata.normalize('NFKD',s or '') if not unicodedata.combining(c)).upper().replace('-',' ')
def get(url):
    for attempt in range(3):
        try:
            with urlopen(Request(url,headers={'User-Agent':'BRF-CampoVerde/1.0','Accept':'application/json'}),timeout=60) as r:return json.load(r)
        except Exception:
            if attempt==2:raise
            time.sleep(2*(attempt+1))
def coletar():
    page=1;pages=None;total=None;rows=[];ids=set()
    while pages is None or page<=pages:
        data=get(BASE+'/api/norma/normajuridica/?tipo=3&page='+str(page))
        p=data['pagination'];items=data['results']
        if not isinstance(items,list):raise ValueError('Página inválida')
        if pages is None:pages=p['total_pages'];total=p['total_entries']
        if p['total_pages']!=pages or p['total_entries']!=total or p['page']!=page or pages>1000:raise ValueError('Paginação inconsistente')
        for x in items:
            if x.get('id') in ids or x.get('tipo')!=3:raise ValueError('Identificador duplicado ou tipo divergente')
            ids.add(x['id']);rows.append(x)
        page+=1
    if len(rows)!=total:raise ValueError('Lista incompleta')
    found=[]
    for x in rows:
        e=norm(x.get('ementa',''))
        if 'CIDADA' in e and ('CAMPOVERDENSE' in e or 'CAMPO VERDENSE' in e):
            found.append({'id':x['id'],'numero':x.get('numero'),'ano':x.get('ano'),'data':x.get('data'),'ementa':x.get('ementa'),'url':BASE+'/norma/'+str(x['id'])})
    if not found:raise ValueError('Nenhum decreto localizado')
    d={'fonte':BASE+'/api/norma/normajuridica/?tipo=3','consultado_em':datetime.now(timezone.utc).isoformat(),'total_decretos_analisados':total,'total':len(found),'cobertura':'Busca pela ementa dos decretos legislativos da Câmara. A identificação completa dos homenageados exige leitura dos textos; ementas diferentes podem não ser encontradas.','registros':found}
    dest=Path('dados/decretos-cidadania.json');dest.parent.mkdir(exist_ok=True);tmp=dest.with_suffix('.tmp');tmp.write_text(json.dumps(d,ensure_ascii=False,indent=2)+'\n',encoding='utf-8');tmp.replace(dest)
    print('Decretos examinados:',total,'ementas relacionadas:',len(found))
if __name__=='__main__':
    try:coletar()
    except Exception as e:print('ERRO: preservada base anterior:',e,file=sys.stderr);sys.exit(1)
