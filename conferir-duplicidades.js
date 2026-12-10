(() => {
'use strict';
const root=document.createElement('section');root.id='brf-conferir-duplicidades';root.style.cssText='max-width:1100px;margin:24px auto;padding:20px;background:white;border:1px solid #d8dee5;border-radius:16px';
const title=document.createElement('h2');title.textContent='🔗 Conferência entre fontes municipal e estadual';
const note=document.createElement('p');note.textContent='Comparando as fontes...';
const box=document.createElement('div');root.append(title,note,box);document.body.append(root);
const norm=v=>String(v||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toUpperCase();
function numberYear(value,date){let m=String(value||'').trim().match(/^0*(\d+)(?:\s*[-\/]\s*(\d{4}))?$/);if(!m)return null;let year=m[2]||(String(date||'').match(/(?:^|\D)(20\d{2}|19\d{2})(?:\D|$)/)||[])[1];return year?Number(m[1])+'/'+year:null}
function money(v){if(v===null||v===undefined||v==='')return null;let s=String(v).replace(/R\$|\s/g,'');if(s.includes(','))s=s.replace(/\./g,'').replace(',','.');let n=Number(s);return Number.isFinite(n)?Math.round(n*100):null}
const base='https://raw.githubusercontent.com/semciteci-campoverde/buscador-de-recursos/main/dados/';
function get(n){return fetch(location.hostname.endsWith('.github.io')?base+n+'?t='+Date.now():'./dados/'+n,{cache:'no-cache'}).then(r=>{if(!r.ok)throw Error('Falha');return r.json()})}
Promise.all([get('convenios-municipais.json'),get('convenios-estaduais.json')]).then(([a,b])=>{
 if(!Array.isArray(a.registros)||a.total!==a.registros.length||!Array.isArray(b.registros)||b.total!==b.registros.length)throw Error('Base incompleta');
 let candidates=[];
 for(const m of a.registros){
  const key=numberYear(m.numero,m.data);if(!key)continue;
  const matches=b.registros.filter(s=>numberYear(s.conv_numero,s.conv_dt_inicio)===key&&norm(s.conv_ent_prop).includes('PREFEITURA MUNICIPAL DE CAMPO VERDE')&&money(m.valor_concedente)!==null&&money(m.valor_concedente)===money(s.valor_concedente));
  if(matches.length===1)candidates.push({m,s:matches[0],key});
 }
 note.textContent=candidates.length+' possíveis registros correspondentes: mesmo número e ano, Prefeitura como proponente e valor do concedente igual. Confira objeto e documentos antes de considerar que são o mesmo convênio. Os valores não são somados aqui.';
 for(const {m,s,key} of candidates){const details=document.createElement('details');details.className='brf-direto-item';const summary=document.createElement('summary');summary.textContent='Possível correspondência · '+key;const body=document.createElement('div');body.className='brf-direto-info';const p=document.createElement('p');p.textContent='Prefeitura: '+(m.titulo||m.objeto||'sem título')+' · Estado: '+(s.conv_ent_concede||'órgão não informado')+'.';const a=document.createElement('a');a.href=m.fonte;a.target='_blank';a.rel='noopener noreferrer';a.textContent='Registro municipal ↗';const link=document.createElement('a');link.href='https://transparencia.cge.mt.gov.br/convenios';link.target='_blank';link.rel='noopener noreferrer';link.textContent=' Consultar identificador SIGCON '+s.conv_id+' ↗';body.append(p,a,document.createTextNode(' · '),link);details.append(summary,body);box.append(details)}
}).catch(()=>{note.textContent='Não foi possível comparar as bases. A ausência da comparação não comprova ausência de duplicidades.'});
const interno=document.createElement('div');const h3=document.createElement('h3');h3.textContent='Conferência de possíveis repetições no portal municipal';const p2=document.createElement('p');p2.textContent='Comparando registros municipais...';interno.append(h3,p2);root.append(interno);
get('convenios-municipais.json').then(d=>{
 if(!Array.isArray(d.registros)||d.total!==d.registros.length)throw Error('Base incompleta');
 const candidatos=[];
 for(const a of d.registros){
  const match=norm(a.titulo).match(/CONVENIO\s*(?:N[ºO.]\s*)?(\d{6,})\s*\/\s*(\d{4})/); if(!match)continue;
  const codigo=match[1], concedente=norm(a.concedente);
  if(!concedente.includes('MINISTERIO'))continue;
  for(const b of d.registros){
   if(a.id===b.id||String(b.numero).trim()!==codigo)continue;
   const origem=norm([b.concedente,b.subcategoria,b.categoria].join(' '));
   const nome=norm(b.titulo);if(!origem.includes('MINISTERIO')||!nome.includes('PREFEITURA'))continue;
   if(!origem.includes('AGRICULTURA')||!concedente.includes('AGRICULTURA'))continue;
   candidatos.push({a,b,codigo});
  }
 }
 p2.textContent=candidatos.length+' possíveis registros relacionados: mesmo identificador federal e órgão informado nas descrições. Confira os dois documentos; datas e valores podem estar incompletos. Não é uma confirmação automática de duplicidade.';
 for(const {a,b,codigo} of candidatos){
  const details=document.createElement('details');details.className='brf-direto-item';const summary=document.createElement('summary');summary.textContent='Possível correspondência municipal · '+codigo;const body=document.createElement('div');body.className='brf-direto-info';const desc=document.createElement('p');desc.textContent=(a.titulo||'Registro')+' · '+(b.objeto||b.titulo||'Registro');body.append(desc);
  for(const [item,label] of [[a,'Primeiro registro municipal ↗'],[b,'Segundo registro municipal ↗']]){const link=document.createElement('a');link.href=item.fonte;link.target='_blank';link.rel='noopener noreferrer';link.textContent=label;body.append(link,document.createTextNode(' · '))}
  details.append(summary,body);interno.append(details);
 }
}).catch(()=>{p2.textContent='Não foi possível comparar os registros municipais. Isso não comprova ausência de repetição.'});
})();
