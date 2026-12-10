(() => {
'use strict';
const sec=document.createElement('details');sec.id='brf-transferencias-tesouro';sec.className='brf-grupo-secao';sec.style.cssText='max-width:1100px;margin:24px auto;padding:20px;background:#fff;border:1px solid #d8dee5;border-radius:16px';
const h=document.createElement('summary');h.textContent='🏛️ Transferências: Tesouro Nacional';
const info=document.createElement('p');info.textContent='Carregando dados do Tesouro...';const list=document.createElement('div');list.className='brf-ano-list';sec.append(h,info,list);document.body.append(sec);
const url=location.hostname.endsWith('.github.io')?'https://raw.githubusercontent.com/semciteci-campoverde/buscador-de-recursos/main/dados/transferencias-tesouro.json?t='+Date.now():'./dados/transferencias-tesouro.json';
fetch(url,{cache:'no-cache'}).then(r=>{if(!r.ok)throw Error('Dados indisponíveis');return r.json()}).then(d=>{
 if(!Array.isArray(d.fontes)||d.fontes.length!==3||d.fontes.some(f=>!Array.isArray(f.registros)||!f.registros.length))throw Error('Dados incompletos');
 info.textContent='Fonte: Tesouro Nacional (SIAFI), consulta em '+new Date(d.consultado_em).toLocaleString('pt-BR',{timeZone:'America/Cuiaba'})+'. FPM, Fundeb e ITR: dados mensais publicados para Campo Verde. A consulta ocorre duas vezes ao dia, mas a fonte é atualizada mensalmente. Os valores podem ser revistos pelo Tesouro. Não somar automaticamente a outras fontes; Fundeb e FPM podem ter relações contábeis.';
 if(!Number.isFinite(Date.parse(d.consultado_em))||Date.now()-Date.parse(d.consultado_em)>30*60*60*1000)info.append(' ⚠️ Consulta possivelmente desatualizada: confira a fonte.');
 for(const fonte of d.fontes){
  const el=document.createElement('details');el.className='brf-direto-item';const head=document.createElement('summary');head.textContent=fonte.nome+' · histórico mensal';const body=document.createElement('div');body.className='brf-direto-info';
  const select=document.createElement('select');select.setAttribute('aria-label','Ano de '+fonte.nome);const years=[...new Set(fonte.registros.map(x=>x.ano))].sort((a,b)=>b-a);for(const y of years){const o=document.createElement('option');o.value=y;o.textContent=y;select.append(o)}
  const p=document.createElement('p');const a=document.createElement('a');a.href=fonte.url;a.target='_blank';a.rel='noopener noreferrer';a.textContent='Arquivo oficial do Tesouro ↗';
  function update(){const rows=fonte.registros.filter(r=>String(r.ano)===select.value).sort((a,b)=>a.mes-b.mes);p.textContent=rows.map(r=>String(r.mes).padStart(2,'0')+'/'+r.ano+': '+Number(r.valor).toLocaleString('pt-BR',{style:'currency',currency:'BRL'})).join(' · ')||'Sem registros para este ano.'}select.onchange=update;update();body.append(select,p,a);el.append(head,body);list.append(el)
 }
}).catch(()=>{info.textContent='Dados do Tesouro indisponíveis ou incompletos. Consulte o Tesouro Nacional; isso não indica ausência de repasses.';const a=document.createElement('a');a.href='https://www.tesourotransparente.gov.br/ckan/dataset/transferencias-obrigatorias-da-uniao-por-municipio';a.textContent='Consultar dados oficiais ↗';a.target='_blank';a.rel='noopener noreferrer';list.append(a)});
})();
