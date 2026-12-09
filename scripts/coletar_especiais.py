#!/usr/bin/env python3
"""Consulta planos de transferências especiais destinados à Prefeitura de Campo Verde."""
import json
import sys
from datetime import datetime, timezone
from pathlib import Path
from urllib.parse import urlencode
from urllib.request import Request, urlopen

BASE = "https://api-publica.transferegov.gestao.gov.br/especiais/"
CNPJ = "24950495000188"
FIELDS = (
    "id_plano_acao", "codigo_plano_acao", "ano_plano_acao", "situacao_plano_acao",
    "motivo_impedimento_plano_acao", "data_aceite_plano_acao",
    "nome_parlamentar_emenda_plano_acao", "ano_emenda_parlamentar_plano_acao",
    "numero_emenda_parlamentar_plano_acao", "valor_custeio_plano_acao",
    "valor_investimento_plano_acao", "categoria_despesa_plano_acao",
    "codigo_descricao_areas_politicas_publicas_plano_acao", "nome_objeto",
    "detalhamento_objeto"
)

def get(path, params=None):
    url = BASE + path + ("?" + urlencode(params) if params else "")
    request = Request(url, headers={"Accept": "application/json", "User-Agent": "BRF-CampoVerde/1.0"})
    with urlopen(request, timeout=45) as response:
        if response.status != 200:
            raise ValueError("Falha HTTP %s" % response.status)
        body = response.read(5000001)
    if len(body) > 5000000:
        raise ValueError("Resposta acima do limite")
    return json.loads(body)

def paginated(path, params):
    rows = []
    page = 1
    expected = None
    while True:
        result = get(path, dict(params, pagina=page, tamanho_da_pagina=200))
        if not isinstance(result, dict) or not isinstance(result.get("data"), list):
            raise ValueError("Resposta ou lista inesperada em " + path)
        total = result.get("total_items")
        pages = result.get("total_pages")
        if not isinstance(total, int) or not isinstance(pages, int) or total < 0 or pages < 0 or pages > 500:
            raise ValueError("Paginação inválida em " + path)
        if expected is None: expected = total
        if total != expected: raise ValueError("Total mudou durante a coleta")
        rows.extend(result["data"])
        if page >= max(1, pages): break
        if not result["data"]: raise ValueError("Página intermediária vazia")
        page += 1
    if len(rows) != expected: raise ValueError("Paginação incompleta em " + path)
    return rows

def main():
    beneficiaries = paginated("beneficiarios-especiais", {"cnpj_beneficiario": CNPJ})
    beneficiaries = [b for b in beneficiaries if str(b.get("cnpj_beneficiario", "")).replace(".", "").replace("/", "").replace("-", "") == CNPJ]
    if len(beneficiaries) != 1 or not beneficiaries[0].get("id_beneficiario"):
        raise ValueError("Beneficiário municipal não identificado de forma única")
    bid = beneficiaries[0]["id_beneficiario"]
    rows = paginated("planos-acao-especiais", {"id_beneficiario": bid})
    ids = set()
    records = []
    for row in rows:
        pid = row.get("id_plano_acao")
        if not pid or pid in ids or row.get("id_beneficiario") != bid:
            raise ValueError("Plano inválido, repetido ou de outro beneficiário")
        ids.add(pid)
        records.append({key: row.get(key) for key in FIELDS})
    records.sort(key=lambda r: (r.get("ano_plano_acao") or 0, r.get("id_plano_acao") or 0), reverse=True)
    result = {
        "fonte": BASE + "docs",
        "beneficiario": "Município de Campo Verde - MT",
        "consulta_cnpj": CNPJ,
        "consultado_em": datetime.now(timezone.utc).isoformat(),
        "cobertura": "Planos de transferências especiais do Transferegov para o CNPJ da Prefeitura. Valores dos planos não são comprovação de pagamento. A mesma emenda pode ter mais de um plano; não some os planos automaticamente.",
        "total_planos": len(records),
        "planos": records,
    }
    dest = Path("dados/transferencias-especiais.json")
    dest.parent.mkdir(exist_ok=True)
    tmp = dest.with_suffix(".tmp")
    tmp.write_text(json.dumps(result, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    tmp.replace(dest)
    print("Planos especiais:", len(records))

if __name__ == "__main__":
    try:
        main()
    except Exception as exc:
        print("ERRO: coleta federal não substituiu a base anterior:", exc, file=sys.stderr)
        sys.exit(1)
