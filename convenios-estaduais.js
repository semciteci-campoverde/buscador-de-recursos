(() => {
'use strict';
const sec=document.createElement('details');sec.id='brf-convenios-estaduais';sec.classList.add('brf-grupo-secao');sec.style.cssText='max-width:1100px;margin:24px auto;padding:20px;background:#fff;border:1px solid #d8dee5;border-radius:16px';
const h=document.createElement('summary');h.textContent='🏛️ Convênios estaduais relacionados a Campo Verde';
const info=document.createElement('p');info.textContent='Consultando dados estaduais...';
const search=document.createElement('input');search.type='search';search.placeholder='Pesquisar por órgão, entidade, objeto ou número';search.setAttribute('aria-label','Pesquisar convênios estaduais');search.style.cssText='width:100%;padding:12px;border:1px solid #888;border-radius:8px';
const count=document.createElement('p'),list=document.createElement('div');sec.append(h,info,search,count,list);document.body.append(sec);
const norm=x=>String(x??'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
const fmt=x=>x===null||x===undefined||x===''?'Não informado':Number.isFinite(Number(x))?Number(x).toLocaleString('pt-BR',{style:'currency',currency:'BRL'}):String(x);
const line=(box,label,value)=>{if(value===null||value===undefined||value==='')return;const p=document.createElement('p'),b=document.createElement('b');b.textContent=label+': ';p.append(b,document.createTextNode(String(value)));box.append(p)};
const base='https://raw.githubusercontent.com/semciteci-campoverde/buscador-de-recursos/main/dados/convenios-estaduais.json?t='+Date.now();
fetch(location.hostname.endsWith('.github.io')?base:'./dados/convenios-estaduais.json',{cache:'no-cache'}).then(r=>{if(!r.ok)throw Error('Falha');return r.json()}).then(d=>{
 if(!Array.isArray(d.registros)||d.registros.length!==d.total)throw Error('Base incompleta');
 info.textContent='Fonte: Portal da Transparência de Mato Grosso / SIGCON · consulta em '+new Date(d.consultado_em).toLocaleString('pt-BR',{timeZone:'America/Cuiaba'})+'. Inclui registros que mencionam Campo Verde no proponente ou objeto; confirme o município beneficiado e os valores. O mesmo convênio pode aparecer em outras áreas do BRF: não some novamente.';
 if(!Number.isFinite(Date.parse(d.consultado_em)) || Date.now()-Date.parse(d.consultado_em)>30*60*60*1000) info.append(' ⚠️ Dados possivelmente desatualizados: confirme na fonte oficial.');
 const link=document.createElement('a');link.href='https://transparencia.cge.mt.gov.br/convenios';link.target='_blank';link.rel='noopener noreferrer';link.textContent='Consultar o portal estadual ↗';sec.insertBefore(link,search);
 info.append(' Agrupado pelo ano do início da vigência.');
 function render(){let q=norm(search.value),rows=d.registros.filter(p=>norm([p.conv_numero,p.conv_ent_concede,p.conv_ent_prop,p.conv_objeto,p.parlamentar_nome,p.vinculo].join(' ')).includes(q));count.textContent=rows.length+' de '+d.total+' registros estaduais encontrados';list.replaceChildren();
 for(const p of rows){const el=document.createElement('details');el.className='brf-direto-item';const head=document.createElement('summary');head.textContent=(p.conv_numero||'Convênio')+' · '+(p.conv_ent_prop||'Proponente não informado');const body=document.createElement('div');body.className='brf-direto-info';
 line(body,'Relação com Campo Verde',p.vinculo);line(body,'Órgão concedente',p.conv_ent_concede);line(body,'Proponente',p.conv_ent_prop);line(body,'Objeto',p.conv_objeto);line(body,'Parlamentar informado',p.parlamentar_nome||'Não informado');line(body,'Valor total pactuado',fmt(p.valor_total));line(body,'Valor do concedente',fmt(p.valor_concedente));line(body,'Contrapartida',fmt(p.valor_contrapartida));line(body,'Início',p.conv_dt_inicio);line(body,'Fim da vigência',p.conv_vigencia_fim);line(body,'Processo',p.conv_numr_protocolo_sigadoc||p.conv_numr_processo);line(body,'Identificador SIGCON',p.conv_id);
 const a=document.createElement('a');a.href='https://transparencia.cge.mt.gov.br/convenios';a.target='_blank';a.rel='noopener noreferrer';a.textContent='Consultar portal oficial ↗';body.append(a);el.append(head,body);window.brfAdicionarAno(list,window.brfAnoData(p.conv_dt_inicio),el,!!q)}
 }search.addEventListener('input',render);render()
}).catch(()=>{info.textContent='Dados estaduais indisponíveis ou incompletos. Consulte o portal oficial; isso não significa ausência de repasses.';search.disabled=true});
})();