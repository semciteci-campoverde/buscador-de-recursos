(() => {
'use strict';
const sec=document.createElement('section');sec.id='brf-decretos-cidadania';sec.style.cssText='max-width:1100px;margin:24px auto;padding:20px;background:#fff;border:1px solid #d8dee5;border-radius:16px';
const h=document.createElement('h2');h.textContent='🏅 Decretos de cidadania Campo-Verdense';
const info=document.createElement('p');info.textContent='Consultando o índice de decretos...';
const input=document.createElement('input');input.type='search';input.placeholder='Pesquisar ano, número ou nome na ementa';input.setAttribute('aria-label','Pesquisar decretos de cidadania');input.style.cssText='width:100%;padding:12px;border:1px solid #888;border-radius:8px';
const count=document.createElement('p'),list=document.createElement('div');sec.append(h,info,input,count,list);document.body.append(sec);
const norm=x=>String(x??'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
const url=location.hostname.endsWith('.github.io')?'https://raw.githubusercontent.com/semciteci-campoverde/buscador-de-recursos/main/dados/decretos-cidadania.json?t='+Date.now():'./dados/decretos-cidadania.json';
fetch(url,{cache:'no-cache'}).then(r=>{if(!r.ok)throw Error('Falha');return r.json()}).then(d=>{
 if(!Array.isArray(d.registros)||d.registros.length!==d.total)throw Error('Índice incompleto');
 info.textContent='Fonte: SAPL da Câmara · consulta em '+new Date(d.consultado_em).toLocaleString('pt-BR',{timeZone:'America/Cuiaba'})+'. Busca pelas ementas dos decretos legislativos. A maioria não informa os nomes na ementa: abra o documento para conferir os homenageados. A lista nominal ainda não cobre todos os anos.';
 if(!Number.isFinite(Date.parse(d.consultado_em))||Date.now()-Date.parse(d.consultado_em)>30*60*60*1000)info.append(' ⚠️ Dados possivelmente desatualizados: confirme na fonte oficial.');
 function render(){let q=norm(input.value),rows=d.registros.filter(x=>norm([x.numero,x.ano,x.ementa].join(' ')).includes(q));count.textContent=rows.length+' de '+d.total+' decretos encontrados';list.replaceChildren();for(const x of rows){const detail=document.createElement('details');detail.className='brf-direto-item';const s=document.createElement('summary');s.textContent='Decreto legislativo '+x.numero+'/'+x.ano;const body=document.createElement('div');body.className='brf-direto-info';const p=document.createElement('p');p.textContent=x.ementa||'Ementa não informada';const a=document.createElement('a');a.href='https://sapl.campoverde.mt.leg.br/norma/'+encodeURIComponent(x.id);a.target='_blank';a.rel='noopener noreferrer';a.textContent='Abrir decreto oficial ↗';body.append(p,a);detail.append(s,body);list.append(detail)}}
 input.addEventListener('input',render);render()
}).catch(()=>{info.textContent='Índice indisponível ou incompleto. Consulte o SAPL; não significa ausência de títulos.';input.disabled=true});
})();
