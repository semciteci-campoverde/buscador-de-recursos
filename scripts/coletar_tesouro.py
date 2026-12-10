#!/usr/bin/env python3
"""Consulta repasses mensais nos CSV oficiais do Tesouro; não soma fontes."""
import csv, io, json, sys, time
from datetime import datetime, timezone
from decimal import Decimal, InvalidOperation
from pathlib import Path
from urllib.request import Request, urlopen

BASE = 'https://www.tesourotransparente.gov.br/ckan/dataset/3b5a779d-78f5-4602-a6b7-23ece6d60f27/resource/'
FONTES = {
 'FPM': 'd69ff32a-6681-4114-81f0-233bb6b17f58/download/fpm-por-municipio.csv',
 'FUNDEB': '18d5b0ae-8037-461e-8685-3f0d7752a287/download/fundeb-por-municipio.csv',
 'ITR': 'f6ad4e51-fc7e-40bb-b35a-3686da7fde2d/download/itr-por-municipio.csv',
}

def extrair(stream):
    leitor = csv.reader(stream, delimiter=';')
    cabecalho = next(leitor)
    if len(cabecalho) < 6 or cabecalho[0].strip() != 'COD_MUN' or cabecalho[2].strip() != 'UF':
        raise ValueError('Cabeçalho inesperado no arquivo do Tesouro')
    anos = [(i, int(v)) for i, v in enumerate(cabecalho) if v.isdigit() and 1990 <= int(v) <= 2100]
    if not anos: raise ValueError('Sem anos na base')
    linhas = []
    for row in leitor:
        if len(row) != len(cabecalho): raise ValueError('Linha incompleta')
        if row[1].strip().upper() == 'CAMPO VERDE' and row[2].strip().upper() == 'MT': linhas.append(row)
    if len(linhas) != 12 or len({x[4].strip() for x in linhas}) != 12 or any(not x[4].strip().isdigit() or not 1 <= int(x[4]) <= 12 for x in linhas):
        raise ValueError('Meses de Campo Verde incompletos ou repetidos')
    codigos = {x[0].strip() for x in linhas}
    if codigos != {'9779'}: raise ValueError('Identificador municipal SIAFI divergente')
    registros = []
    for row in linhas:
        for col, ano in anos:
            s = row[col].strip()
            if not s or s in ('-', '...'): continue
            negativo = s.startswith('(') and s.endswith(')')
            numero = s[1:-1] if negativo else s
            try: valor = Decimal(numero.replace('.', '').replace(',', '.')) * (-1 if negativo else 1)
            except InvalidOperation: raise ValueError('Valor inválido no Tesouro: '+repr(s)+' ano '+str(ano)+' mês '+row[4])
            if not valor.is_finite(): raise ValueError('Valor inválido')
            registros.append({'ano': ano, 'mes': int(row[4]), 'valor': str(valor)})
    if not registros: raise ValueError('Nenhum repasse encontrado')
    return {'codigo_municipio_fonte': next(iter(codigos)), 'registros': registros}

def coletar(dest=Path('dados/transferencias-tesouro.json')):
    fontes=[]
    for nome, caminho in FONTES.items():
        for attempt in range(3):
            try:
                with urlopen(Request(BASE+caminho, headers={'User-Agent':'BRF Campo Verde/1.0'}),timeout=120) as r:
                    modified=r.headers.get('Last-Modified')
                    parsed=extrair(io.TextIOWrapper(r,encoding='latin-1',newline=''))
                break
            except (OSError, TimeoutError):
                if attempt == 2: raise
                time.sleep(2*(attempt+1))
        fontes.append({'nome':nome,'url':BASE+caminho,'atualizacao_arquivo':modified, **parsed})
    output={'municipio':'Campo Verde - MT','consultado_em':datetime.now(timezone.utc).isoformat(),'cobertura':'Transferências mensais do Tesouro nos arquivos FPM, FUNDEB e ITR. Não inclui todas as modalidades. Não somar automaticamente com outras bases.','fontes':fontes}
    dest.parent.mkdir(parents=True,exist_ok=True)
    temp=dest.with_suffix('.tmp'); temp.write_text(json.dumps(output,ensure_ascii=False,indent=2)+'\n',encoding='utf8'); temp.replace(dest)
    print([(f['nome'],len(f['registros'])) for f in fontes])

if __name__=='__main__':
    try: coletar()
    except Exception as e: print('ERRO; base anterior preservada:',e,file=sys.stderr); sys.exit(1)
