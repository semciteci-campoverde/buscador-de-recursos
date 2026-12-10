#!/usr/bin/env python3
"""Coleta despesas orçamentárias por natureza, sem somar linhas hierárquicas."""
import argparse, datetime, decimal, json, pathlib, re, time, urllib.request
from zoneinfo import ZoneInfo

URL = 'https://www.gp.srv.br/transparencia_campoverde/servlet/api_consulta?despesas_v1'
FIELDS = ('vlr_empenhado', 'vlr_liquidado', 'vlr_pago')
D = decimal.Decimal

def amount(v):
    return D(str(v or 0))

def month(year, month):
    payload = json.dumps({'unidade_gestora_id': 2, 'exercicio': year, 'mes': month}).encode()
    req = urllib.request.Request(URL, data=payload, headers={'Content-Type': 'application/json', 'User-Agent': 'BRF-Campo-Verde/1.0'})
    with urllib.request.urlopen(req, timeout=45) as response:
        rows = json.load(response, parse_float=D)
    if not isinstance(rows, list) or not rows or rows[0].get('orgao_descricao') != 'DESPESAS':
        raise ValueError(f'Resposta incompleta para {year}/{month}')
    categories = {}
    current = None
    for row in rows:
        label = str(row.get('orgao_descricao', ''))
        match = re.match(r'^(\d{10})\s*-\s*(.+)$', label)
        if match:
            code, title = match.groups()
            current = categories.setdefault(code, {'codigo': code, 'descricao': title, 'credores':{}, **{field:D(0) for field in FIELDS}})
            for field in FIELDS:
                current[field] += amount(row.get(field))
            continue
        creditor = re.match(r'^01\s*-\s*(.+)$', label)
        if current is not None and creditor:
            name = creditor.group(1).strip()
            dest = current['credores'].setdefault(name, {'nome':name, **{field:D(0) for field in FIELDS}})
            for field in FIELDS:
                dest[field] += amount(row.get(field))
        else:
            current = None
    for item in categories.values():
        for field in FIELDS:
            if abs(sum((c[field] for c in item['credores'].values()), D(0)) - item[field]) > D('0.05'):
                raise ValueError(f"Detalhes dos credores não conferem com a categoria {item['codigo']} em {year}/{month}")
    for field in FIELDS:
        if abs(sum((x[field] for x in categories.values()), D(0)) - amount(rows[0].get(field))) > D('0.05'):
            raise ValueError(f'Categorias não conferem com total {field} de {year}/{month}')
    return categories, {field:amount(rows[0].get(field)) for field in FIELDS}

def collect(years):
    today = datetime.datetime.now(ZoneInfo('America/Cuiaba'))
    result = []
    for year in years:
        annual, totals = {}, {field:D(0) for field in FIELDS}
        last = today.month if year == today.year else 12
        for m in range(1, last + 1):
            groups, total = month(year, m)
            for field in FIELDS: totals[field] += total[field]
            for code, group in groups.items():
                dest = annual.setdefault(code, {'codigo': code, 'descricao': group['descricao'], 'credores':{}, **{field:D(0) for field in FIELDS}})
                for field in FIELDS: dest[field] += group[field]
                for name, creditor in group['credores'].items():
                    person = dest['credores'].setdefault(name, {'nome':name,'meses':[], **{field:D(0) for field in FIELDS}})
                    for field in FIELDS: person[field] += creditor[field]
                    person['meses'].append({'mes':m, **{field:float(creditor[field]) for field in FIELDS}})
        conv = lambda x: {k:float(v) if isinstance(v,D) else v for k,v in x.items()}
        cats=[]
        for item in sorted(annual.values(),key=lambda x:x['codigo']):
            record=conv(item)
            record['credores']=[conv(x) for x in sorted(item['credores'].values(),key=lambda x:(-x['vlr_pago'],x['nome']))]
            cats.append(record)
        result.append({'ano':year,'meses_conferidos':last,'totais':conv(totals),'categorias':cats})
    return {'consultado_em':today.isoformat(), 'fonte':'Câmara Municipal de Campo Verde – API dados abertos despesas_v1', 'fonte_url':'https://www.gp.srv.br/transparencia_campoverde/servlet/api_dados_abertos?2', 'escopo':'Despesas orçamentárias por natureza; não inclui necessariamente todas as saídas financeiras ou despesas extraorçamentárias.', 'anos':result}

if __name__ == '__main__':
    parser=argparse.ArgumentParser()
    parser.add_argument('--ano',type=int)
    args=parser.parse_args()
    now=datetime.datetime.now(ZoneInfo('America/Cuiaba')).year
    years=[args.ano] if args.ano else list(range(2023,now+1))
    data=collect(years)
    path=pathlib.Path('dados/despesas-camara.json')
    path.write_text(json.dumps(data,ensure_ascii=False,indent=2)+'\n',encoding='utf-8')
    print('Meses conferidos:', [(a['ano'],a['meses_conferidos'],a['totais']) for a in data['anos']])
