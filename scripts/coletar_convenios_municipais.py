#!/usr/bin/env python3
"""Indexa convênios publicados no portal municipal. Não calcula totais."""
import json, re, sys, time
from datetime import datetime, timezone
from html.parser import HTMLParser
from urllib.request import Request, urlopen
from urllib.parse import urljoin, urlparse
from pathlib import Path

BASE = 'https://transparencia.campoverde.mt.gov.br'
PREFIX = '/Convenios/Convenios--acordos-repassados/'
LABELS = ['Nº', 'Data', 'Categoria', 'Subcategoria', 'Concedente', 'Convenente', 'Vigência', 'Valor Total do Convênio', 'Valor Total do Concedente', 'Valor Total do Convenente', 'Valor do Aditivo', 'Valores Repassados', 'Valores Recebidos', 'Título', 'Objeto do Convênio', 'Documentos']
class Parser(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.rows=[]; self.row=None; self.in_table=False; self.anchor=None; self.last=None
    def handle_starttag(self, tag, attrs):
        a=dict(attrs)
        if tag=='table' and a.get('id')=='table-downloads-interna': self.in_table=True
        if self.in_table and tag=='tr' and 'col-line' in a.get('class','').split():
            self.row={'text':[], 'href':None, 'id':None}
        if tag=='a':
            self.anchor={'href':a.get('href',''), 'text':[]}
            if self.row is not None and a.get('data-codigo'):
                self.row['href']=a.get('href'); self.row['id']=a['data-codigo']
    def handle_data(self, value):
        if self.row is not None: self.row['text'].append(value)
        if self.anchor is not None: self.anchor['text'].append(value)
    def handle_endtag(self, tag):
        if tag=='a' and self.anchor is not None:
            if ''.join(self.anchor['text']).strip()=='Última': self.last=self.anchor['href']
            self.anchor=None
        if tag=='tr' and self.row is not None:
            self.rows.append(self.row); self.row=None
        if tag=='table' and self.in_table: self.in_table=False

def fetch(page):
    req=Request(BASE+PREFIX+str(page)+'/',headers={'User-Agent':'BRF-CampoVerde/1.0 (consulta publica)'})
    with urlopen(req,timeout=35) as resp:
        if resp.status != 200: raise ValueError('HTTP '+str(resp.status))
        body=resp.read()
        if len(body)>5000000: raise ValueError('Pagina excessivamente grande')
        return body.decode('utf-8')

def collect(fetcher=fetch):
    records={}; last=None
    for page in range(1,101):
        p=Parser(); p.feed(fetcher(page))
        if page==1:
            if p.last:
                match=re.search(r'/(\d+)/?$',urlparse(p.last).path)
                if not match: raise ValueError('Paginacao nao reconhecida')
                last=int(match.group(1))
            else: last=1
            if not 1<=last<=100: raise ValueError('Limite de paginacao invalido')
        if not p.rows: raise ValueError('Pagina %d sem registros; coleta interrompida'%page)
        for row in p.rows:
            if not row['id'] or not row['href']: raise ValueError('Registro sem identificador ou link')
            text=' '.join(' '.join(row['text']).split())
            text=re.sub(r'\s+Visualizar(?:\s+Documentos:.*)?$', '', text)
            pattern=r'(?:^|\s)('+'|'.join(re.escape(x) for x in LABELS)+r')\s*:\s*'
            matches=list(re.finditer(pattern,text))
            fields={m.group(1):text[m.end():matches[i+1].start()].strip() if i+1<len(matches) else text[m.end():].strip() for i,m in enumerate(matches)}
            href=urljoin(BASE+'/',row['href'])
            if urlparse(href).hostname != urlparse(BASE).hostname: raise ValueError('Link fora da fonte')
            item={'id':row['id'],'fonte':href,'numero':fields.get('Nº',''),'data':fields.get('Data',''),'categoria':fields.get('Categoria',''),'subcategoria':fields.get('Subcategoria',''),'concedente':fields.get('Concedente',''),'convenente':fields.get('Convenente',''),'vigencia':fields.get('Vigência',''),'valor_total':fields.get('Valor Total do Convênio',''),'valor_concedente':fields.get('Valor Total do Concedente',''),'valor_convenente':fields.get('Valor Total do Convenente',''),'valor_aditivo':fields.get('Valor do Aditivo',''),'valores_repassados':fields.get('Valores Repassados',''),'valores_recebidos':fields.get('Valores Recebidos',''),'titulo':fields.get('Título',''),'objeto':fields.get('Objeto do Convênio','')}
            if not item['numero'] or not item['data'] or not item['titulo']: raise ValueError('Campos obrigatorios ausentes')
            if item['id'] in records and records[item['id']]!=item: raise ValueError('Identificador duplicado com dados divergentes')
            records[item['id']]=item
        if page>=last: break
    # Agrupa somente quando data, número/ano e objeto extenso coincidirem.
    # Registros que não possuem evidência suficiente permanecem separados.
    grouped={}
    for item in records.values():
        num=re.fullmatch(r'0*(\d+)(?:\s*/\s*(\d{4}))?',item['numero'].strip())
        date=re.fullmatch(r'\d{2}/\d{2}/(\d{4})',item['data'])
        obj=' '.join(item['objeto'].casefold().split())
        if num and date and len(obj)>=35:
            year=num.group(2) or date.group(1)
            key=(int(num.group(1)),year,item['data'],obj)
        else:
            key=('id',item['id'])
        if key not in grouped:
            grouped[key]=item
        else:
            old=grouped[key]
            # Se dados financeiros ou partes discordarem, não presume duplicidade.
            fields=('concedente','convenente','valor_total','valor_concedente','valor_convenente')
            conflict=any(old.get(k) and item.get(k) and old[k].casefold()!=item[k].casefold() for k in fields)
            if conflict:
                grouped[('id',item['id'])]=item
                continue
            score=lambda x: sum(bool(x.get(k)) for k in fields)
            best,other=(item,old) if score(item)>score(old) else (old,item)
            best['fontes_relacionadas']=list(dict.fromkeys(best.get('fontes_relacionadas',[])+[other['fonte']]+other.get('fontes_relacionadas',[])))
            grouped[key]=best
    return list(grouped.values()),last

if __name__=='__main__':
    try:
        rows,pages=collect()
        if len(rows)<10: raise ValueError('Quantidade suspeita de registros')
        result={'fonte':BASE+PREFIX,'consultado_em':datetime.now(timezone.utc).isoformat(),'paginas':pages,'total':len(rows),'cobertura':'Somente convênios publicados no portal municipal. Não abrange automaticamente todas as emendas, transferências estaduais, federais ou fundo a fundo. Valores e autoria requerem conferência.','registros':rows}
        dest=Path('dados/convenios-municipais.json'); dest.parent.mkdir(exist_ok=True)
        tmp=dest.with_suffix('.tmp'); tmp.write_text(json.dumps(result,ensure_ascii=False,indent=2)+'\n',encoding='utf-8'); tmp.replace(dest)
        print('Coleta municipal concluida:',len(rows),'registros em',pages,'paginas')
    except Exception as exc:
        print('ERRO: coleta nao substituiu dados anteriores:',exc,file=sys.stderr); sys.exit(1)
