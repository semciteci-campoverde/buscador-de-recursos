#!/usr/bin/env python3
"""Planos fundo a fundo do Transferegov vinculados ao município."""
import json
import sys
from datetime import datetime, timezone
from pathlib import Path
from urllib.parse import urlencode
from urllib.request import Request, urlopen

BASE = "https://api-publica.transferegov.gestao.gov.br/fundoafundo/"
IBGE = 5102678
FIELDS = ("id_plano_acao", "codigo_plano_acao", "data_inicio_vigencia_plano_acao",
 "data_fim_vigencia_plano_acao", "objetivos_plano_acao", "situacao_plano_acao",
 "valor_repasse_emenda_plano_acao", "valor_repasse_especifico_plano_acao",
 "valor_repasse_voluntario_plano_acao", "valor_total_repasse_plano_acao",
 "valor_recursos_proprios_plano_acao", "valor_total_plano_acao",
 "nome_orgao_repassador_plano_acao", "nome_ente_recebedor_plano_acao",
 "codigo_ibge_municipio_ente_recebedor_plano_acao", "nome_fundo_repassador_plano_acao",
 "nome_fundo_vinculado_plano_acao", "id_programa")

def main():
    page, expected, records, seen = 1, None, [], set()
    while True:
        params = {"nome_municipio_ente_recebedor_plano_acao": "Campo Verde",
                  "uf_ente_recebedor_plano_acao": "MT",
                  "pagina": page, "tamanho_da_pagina": 200}
        url = BASE + "planos-acao?" + urlencode(params)
        with urlopen(Request(url, headers={"Accept":"application/json","User-Agent":"BRF-CampoVerde/1.0"}),timeout=45) as response:
            body = response.read(5000001)
        if len(body)>5000000: raise ValueError("Resposta acima do limite")
        result=json.loads(body)
        rows=result.get("data")
        total=result.get("total_items"); pages=result.get("total_pages")
        if not isinstance(rows,list) or not isinstance(total,int) or not isinstance(pages,int) or pages<0 or pages>500: raise ValueError("Resposta ou paginação inválida")
        if expected is None: expected=total
        if total!=expected: raise ValueError("Total mudou durante a coleta")
        for row in rows:
            pid=row.get("id_plano_acao")
            if not pid or pid in seen or row.get("codigo_ibge_municipio_ente_recebedor_plano_acao") != IBGE: raise ValueError("Plano repetido ou de outro município")
            seen.add(pid); records.append({key:row.get(key) for key in FIELDS})
        if page>=max(1,pages): break
        if not rows: raise ValueError("Página intermediária vazia")
        page+=1
    if len(records)!=expected: raise ValueError("Paginação incompleta")
    records.sort(key=lambda r:(r.get("data_inicio_vigencia_plano_acao") or "",r.get("id_plano_acao") or 0),reverse=True)
    result={"fonte":BASE+"docs","municipio":"Campo Verde - MT","ibge":IBGE,
      "consultado_em":datetime.now(timezone.utc).isoformat(),
      "cobertura":"Planos registrados no módulo fundo a fundo do Transferegov para o município. Não cobre todos os repasses de saúde ou assistência social. Valores dos planos não comprovam pagamento.",
      "total_planos":len(records),"planos":records}
    dest=Path("dados/fundo-a-fundo.json");dest.parent.mkdir(exist_ok=True)
    tmp=dest.with_suffix(".tmp");tmp.write_text(json.dumps(result,ensure_ascii=False,indent=2)+"\n",encoding="utf-8");tmp.replace(dest)
    print("Planos fundo a fundo:",len(records))
if __name__=="__main__":
    try: main()
    except Exception as exc:
        print("ERRO: coleta fundo a fundo não substituiu a base anterior:",exc,file=sys.stderr)
        sys.exit(1)
