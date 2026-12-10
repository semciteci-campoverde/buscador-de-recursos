#!/usr/bin/env python3
"""Consulta sessões realizadas no SAPL, sem inferir resultados de votações."""
import json, sys
from datetime import datetime, timezone
from pathlib import Path
from urllib.request import Request, urlopen
from urllib.parse import urlencode
from concurrent.futures import ThreadPoolExecutor
BASE="https://sapl.campoverde.mt.leg.br"
def get_json(path, params=None):
    url=BASE+path+('?' + urlencode(params) if params else '')
    with urlopen(Request(url,headers={'User-Agent':'BRF-CampoVerde/1.0','Accept':'application/json'}),timeout=45) as response:
        return json.load(response)

def todos(path, params):
    entries=[]; page=1; pages=None; total=None
    while pages is None or page<=pages:
        data=get_json(path,{**params,'page':page})
        p=data['pagination']; result=data['results']
        if pages is None: pages=p['total_pages']; total=p['total_entries']
        if p['total_pages']!=pages or p['total_entries']!=total or not isinstance(result,list):
            raise ValueError('Paginação SAPL inconsistente')
        entries.extend(result);page+=1
    if len(entries)!=total or len({x['id'] for x in entries})!=total:
        raise ValueError('Lista SAPL incompleta ou duplicada')
    return entries

def detalhe(materia_id):
    materia=get_json('/api/materia/materialegislativa/'+str(materia_id)+'/')
    if materia.get('id')!=materia_id: raise ValueError('Matéria divergente')
    autorias=todos('/api/materia/autoria/',{'materia':materia_id})
    autores=[]
    for a in autorias:
        label=a.get('__str__','')
        if label.startswith('Autoria: '): autores.append(label[len('Autoria: '):].split(' - ',1)[0])
    return {'id':materia_id,'nome':materia.get('__str__','Matéria'),
            'ementa':materia.get('ementa') or '', 'autores':autores}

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
    selected=realizadas[:3]
    for r in selected:
        sessao={"id":r["id"],"nome":r["__str__"],"data":r["data_inicio"],"hora":r.get("hora_inicio"),"ata":r.get("upload_ata"),"pauta":r.get("upload_pauta"),"finalizada":r.get("finalizada")}
        for field, endpoint in [('ordem','ordemdia'),('expediente','expedientemateria')]:
            entries=todos('/api/sessao/'+endpoint+'/',{'sessao_plenaria':r['id']})
            if any(x.get('sessao_plenaria')!=r['id'] or not isinstance(x.get('materia'),int) for x in entries):
                raise ValueError('Item da sessão inválido')
            sessao[field]=[{'id':x['id'],'materia_id':x['materia'],'ordem':x.get('numero_ordem'),'resultado':x.get('resultado') or '', 'observacao':x.get('observacao') or ''} for x in entries]
        result['sessoes'].append(sessao)
    ids=sorted({x['materia_id'] for sessao in result['sessoes'] for field in ('ordem','expediente') for x in sessao[field]})
    with ThreadPoolExecutor(max_workers=4) as pool:
        details=dict(zip(ids,pool.map(detalhe,ids)))
    for sessao in result['sessoes']:
        for field in ('ordem','expediente'):
            for item in sessao[field]: item.update(details[item['materia_id']])
    print('Matérias verificadas:',len(ids))
    dest=Path("dados/sessoes-sapl.json"); dest.parent.mkdir(exist_ok=True); tmp=dest.with_suffix(".tmp");tmp.write_text(json.dumps(result,ensure_ascii=False,indent=2)+"\n",encoding="utf-8");tmp.replace(dest)
    print("Sessões verificadas:",len(rows),"Selecionadas:",[r["id"] for r in result["sessoes"]])
if __name__=="__main__":
    try: coletar()
    except Exception as exc: print("ERRO: preservada base anterior:",exc,file=sys.stderr);sys.exit(1)
