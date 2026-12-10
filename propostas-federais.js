(() => {
'use strict';
const sec=document.createElement('details');
sec.id='brf-propostas-federais'; sec.classList.add('brf-grupo-secao');sec.style.cssText='max-width:1100px;margin:24px auto;padding:20px;background:#fff;border:1px solid #d8dee5;border-radius:16px';
const h=document.createElement('summary');h.textContent='🇧🇷 Propostas federais para Campo Verde';
const info=document.createElement('p');info.textContent='Consultando propostas...';
const search=document.createElement('input');search.type='search';search.placeholder='Pesquisar órgão, beneficiário, objeto ou proposta';search.setAttribute('aria-label','Pesquisar propostas federais');search.style.cssText='width:100%;padding:12px;border:1px solid #888;border-radius:8px';
const count=document.createElement('p'),list=document.createElement('div');
sec.append(h,info,search,count,list);document.body.append(sec);
const norm=x=>String(x??'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
const fmt=x=>x===null||x===undefined||x===''?'Não informado':Number.isFinite(Number(x))?Number(x).toLocaleString('pt-BR',{style:'currency',currency:'BRL'}):String(x);
function line(box,k,v){if(v===null||v===undefined||v==='')return;let p=document.createElement('p'),b=document.createElement('b');b.textContent=k+': ';p.append(b,document.createTextNode(String(v)));box.append(p)}
const url=location.hostname.endsWith('.github.io')?'https://raw.githubusercontent.com/semciteci-campoverde/buscador-de-recursos/main/dados/propostas-federais.json?t='+Date.now():'./dados/propostas-federais.json';
fetch(url,{cache:'no-cache'}).then(r=>{if(!r.ok)throw Error('Falha');return r.json()}).then(d=>{
 if(!Array.isArray(d.fontes)||d.fontes.length!==2||d.fontes.some(f=>!Array.isArray(f.registros)||f.registros.length!==f.total))throw Error('Base incompleta');
 info.textContent='Fontes: Transferegov, módulos Discricionárias e Gestão de Parcerias · consulta em '+new Date(d.consultado_em).toLocaleString('pt-BR',{timeZone:'America/Cuiaba'})+'. São propostas, não pagamentos comprovados. Podem envolver instituições sediadas no município e aparecer em outras áreas; não some valores automaticamente.';
 if(!Number.isFinite(Date.parse(d.consultado_em))||Date.now()-Date.parse(d.consultado_em)>30*60*60*1000)info.append(' ⚠️ Dados possivelmente desatualizados: confirme na fonte oficial.');
 const rows=d.fontes.flatMap(f=>f.registros.map(p=>({f,p})));
 info.append(' Agrupado pelo ano da proposta.');
 function render(){
  const found=rows.filter(({p,f})=>norm([f.modulo,p.nr_proposta,p.id_proposta,p.nm_proponente,p.nm_ente_recebedor,p.desc_orgao,p.nm_unidade_gestora,p.objeto_proposta,p.ds_objeto,p.sit_proposta,p.situacao_proposta].join(' ')).includes(norm(search.value)));
  count.textContent=found.length+' de '+rows.length+' propostas encontradas';list.replaceChildren();
  for(const {f,p} of found){
   const el=document.createElement('details');el.className='brf-direto-item';const summary=document.createElement('summary');summary.textContent=(p.nr_proposta||('Proposta '+p.id_proposta))+' · '+(p.nm_proponente||p.nm_ente_recebedor||'Beneficiário não informado');const body=document.createElement('div');body.className='brf-direto-info';
   line(body,'Módulo',f.modulo==='parcerias'?'Gestão de Parcerias':'Transferências Discricionárias e Legais');line(body,'Identificador',p.id_proposta);line(body,'Órgão ou unidade gestora',p.desc_orgao||p.nm_unidade_gestora);line(body,'Situação da proposta',p.sit_proposta||p.situacao_proposta);line(body,'Modalidade',p.modalidade);line(body,'Objeto',p.objeto_proposta||p.ds_objeto);line(body,'Valor previsto',fmt(p.vl_global_prop??p.nr_vlr_total));line(body,'Valor federal previsto',fmt(p.vl_repasse_prop));line(body,'Contrapartida prevista',fmt(p.vl_contrapartida_prop));line(body,'Data da proposta',p.dia_proposta||p.dt_proposta);const a=document.createElement('a');a.href=f.modulo==='parcerias'?'https://api-publica.transferegov.gestao.gov.br/parcerias/docs':'https://api-publica.transferegov.gestao.gov.br/discricionarias/docs';a.target='_blank';a.rel='noopener noreferrer';a.textContent='Consultar fonte oficial ↗';body.append(a);el.append(summary,body);window.brfAdicionarAno(list,p.ano_proposta||window.brfAnoData(p.dia_proposta||p.dt_proposta)||((String(p.nr_proposta||'').match(/\/(\d{4})$/)||[])[1]),el,!!search.value.trim())
  }
 }search.addEventListener('input',render);render();
}).catch(()=>{info.textContent='Dados de propostas indisponíveis ou incompletos. Consulte o Transferegov; isso não significa ausência de recursos.';search.disabled=true});
})();
