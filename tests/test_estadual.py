import json
import os
import tempfile
from urllib.parse import urlsplit, parse_qs
import sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parents[1] / 'scripts'))
import coletar_estadual as m

old = m.read
original = os.getcwd()
rows = [
    {"conv_id": 1, "conv_numero": "1/2026", "conv_ent_prop": "PREFEITURA MUNICIPAL DE CAMPO VERDE", "conv_objeto": "Teste"},
    {"conv_id": 2, "conv_numero": "2/2026", "conv_ent_prop": "Instituto Regional", "conv_objeto": "Atividade em Campo Verde e outras cidades"},
    {"conv_id": 3, "conv_numero": "3/2026", "conv_ent_prop": "OUTRO MUNICIPIO", "conv_objeto": "Outro"}
]
def fake(url, headers=None):
    if url.endswith("/convenios"): return b'<script src="/assets/app.js"></script>'
    if url.endswith("/assets/app.js"): return b'"X-API-Key":typeof import.meta<"u"&&"test"'
    if url.endswith("/anos"): return b'[2026]'
    if "/total?" in url: return b'[{"total":3}]'
    if "/listagem?" in url: return json.dumps(rows).encode()
    raise ValueError(url)
with tempfile.TemporaryDirectory() as tmp:
    os.chdir(tmp)
    m.read = fake
    m.main()
    with open("dados/convenios-estaduais.json",encoding="utf-8") as file: result=json.load(file)
    assert result["total"] == 2
    byid={x["conv_id"]: x for x in result["registros"]}
    assert byid[1]["vinculo"] == "Prefeitura de Campo Verde"
    assert "confirmar" in byid[2]["vinculo"]
    existing=open("dados/convenios-estaduais.json",encoding="utf-8").read()
    def incomplete(url,headers=None):
        if "/listagem?" in url: return json.dumps(rows[:1]).encode()
        return fake(url,headers)
    m.read=incomplete
    try: m.main()
    except ValueError: pass
    else: raise AssertionError("Lista incompleta deveria falhar")
    assert open("dados/convenios-estaduais.json",encoding="utf-8").read()==existing
    os.chdir(original)
m.read=old
print("Teste de classifica��o e prote��o contra p�ginas incompletas: OK")

