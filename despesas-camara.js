(() => {
'use strict';
const root=document.createElement('details');root.id='brf-despesas-camara';root.className='brf-grupo-secao';root.style.cssText='max-width:1100px;margin:24px auto;padding:20px;background:#fff;border:1px solid #d8dee5;border-radius:16px';
const title=document.createElement('summary');title.textContent='🏛️ Gastos da Câmara Municipal';
const info=document.createElement('p');info.textContent='Consultando despesas oficiais...';
const link=document.createElement('a');link.href='https://www.gp.srv.br/transparencia_campoverde/servlet/despesas_v1?2';link.target='_blank';link.rel='noopener noreferrer';link.textContent='Consultar despesas no portal oficial ↗';
const list=document.createElement('div');list.className='brf-grade-anos';root.append(title,info,link,list);document.body.append(root);
const money=n=>Number(n).toLocaleString('pt-BR',{style:'currency',currency:'BRL'});
const labels={'3190110000':'Folha: vencimentos e vantagens','3190130000':'Pessoal: obrigações patronais','3191130000':'Pessoal: obrigações patronais intraorçamentárias','3390140000':'Viagens: diárias','3390330000':'Viagens: passagens e locomoção','4490510000':'Obras e instalações','3390300000':'Material de consumo','3390390000':'Serviços de terceiros: empresas','3390360000':'Serviços de terceiros: pessoa física','3390400000':'Tecnologia da informação','3390460000':'Auxílio-alimentação','4490520000':'Equipamentos e material permanente'};
const base=location.hostname.endsWith('.github.io')?'https://raw.githubusercontent.com/semciteci-campoverde/buscador-de-recursos/main/dados/despesas-camara.json?t='+Date.now():'./dados/despesas-camara.json';
fetch(base,{cache:'no-cache'}).then(r=>{if(!r.ok)throw Error();return r.json()}).then(d=>{
 if(!Array.isArray(d.anos)||!d.anos.length||d.anos.some(y=>!Array.isArray(y.categorias)||!y.totais))throw Error();
 info.textContent='Fonte: Câmara Municipal · consulta em '+new Date(d.consultado_em).toLocaleString('pt-BR',{timeZone:'America/Cuiaba'})+'. Despesas orçamentárias por natureza, somadas por mês. Valores pagos, liquidados e empenhados são etapas diferentes e não devem ser somados entre si. A classificação pode não identificar todas as despesas de cada finalidade; não cobre necessariamente saídas extraorçamentárias.';
 if(!Number.isFinite(Date.parse(d.consultado_em))||Date.now()-Date.parse(d.consultado_em)>30*60*60*1000)info.append(' ⚠️ Dados possivelmente desatualizados; confira no portal oficial.');
 for(const year of [...d.anos].sort((a,b)=>b.ano-a.ano)){
  const group=document.createElement('details');group.className='brf-ano';
  const heading=document.createElement('summary');heading.textContent='Ano '+year.ano+' · pago '+money(year.totais.vlr_pago)+' · '+year.meses_conferidos+' mês(es) consultados';group.append(heading);
  const cards=document.createElement('div');cards.className='brf-ano-list';
  for(const c of year.categorias){
   const item=document.createElement('details');item.className='brf-direto-item';
   const sum=document.createElement('summary');sum.textContent=(labels[c.codigo]||c.descricao)+' · Pago: '+money(c.vlr_pago)+' · Toque para ver mais';
   const body=document.createElement('div');body.className='brf-direto-info';
   for(const [k,v] of [['Classificação oficial',c.codigo+' – '+c.descricao],['Valor pago',money(c.vlr_pago)],['Valor liquidado',money(c.vlr_liquidado)],['Valor empenhado',money(c.vlr_empenhado)]]){const p=document.createElement('p');p.textContent=k+': '+v;body.append(p)}
   if(Array.isArray(c.credores) && c.credores.length){
    const heading=document.createElement('h4');heading.textContent='Credores ou beneficiários informados';body.append(heading);
    const note=document.createElement('p');note.textContent='Valores por nome apresentados pela fonte; o número de diárias, destino e datas específicas não estão disponíveis nesta consulta.';body.append(note);
    for(const creditor of c.credores){
     const detail=document.createElement('details');
     const head=document.createElement('summary');head.textContent=creditor.nome+' · pago '+money(creditor.vlr_pago);detail.append(head);
     const amounts=document.createElement('p');amounts.textContent='Empenhado: '+money(creditor.vlr_empenhado)+' · Liquidado: '+money(creditor.vlr_liquidado);detail.append(amounts);
     if(Array.isArray(creditor.meses)){
      const months=document.createElement('p');months.textContent='Valores pagos por mês: '+creditor.meses.map(m=>String(m.mes).padStart(2,'0')+'/'+year.ano+': '+money(m.vlr_pago)).join(' · ');detail.append(months);
     }
     body.append(detail);
    }
   }else{
    const unavailable=document.createElement('p');unavailable.textContent='Detalhamento por credor não disponível nesta base. Consulte a fonte oficial.';body.append(unavailable);
   }
   item.append(sum,body);cards.append(item);
  }
  group.append(cards);list.append(group);
 }
}).catch(()=>{info.textContent='Despesas ainda indisponíveis ou incompletas. Consulte o portal oficial; não se trata de gasto zero.'});
})();