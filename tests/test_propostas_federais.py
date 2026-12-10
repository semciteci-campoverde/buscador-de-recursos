import json, os, sys, tempfile
from pathlib import Path
sys.path.insert(0,str(Path(__file__).resolve().parents[1]/'scripts'))
import coletar_propostas_federais as m
orig=m.get
def fake(url):
    if '/discricionarias/' in url: rid=1
    else: rid=2
    return {'data':[{'id_proposta':rid}],'total_pages':1,'total_items':1,'page_number':1,'page_size':100}
with tempfile.TemporaryDirectory() as d:
    old=os.getcwd();os.chdir(d)
    try:
        m.get=fake;m.coletar()
        path=Path('dados/propostas-federais.json')
        previous=path.read_bytes()
        assert [x['total'] for x in json.loads(previous)['fontes']]==[1,1]
        def incomplete(url):
            d=fake(url)
            if '/parcerias/' in url:d['total_items']=2
            return d
        m.get=incomplete
        try:m.coletar()
        except ValueError:pass
        else:raise AssertionError('Coleta incompleta não foi rejeitada')
        assert path.read_bytes()==previous
    finally:os.chdir(old);m.get=orig
print('OK: paginação incompleta preserva a última base válida')
