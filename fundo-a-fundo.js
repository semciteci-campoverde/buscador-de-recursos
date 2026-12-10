(() => {
'use strict';
const sec=document.createElement('details');sec.id='brf-fundo-a-fundo';sec.classList.add('brf-grupo-secao');sec.style.cssText='max-width:1100px;margin:24px auto;padding:20px;background:#fff;border:1px solid #d8dee5;border-radius:16px';
const title=document.createElement('summary');title.textContent='🏛️ Planos federais fundo a fundo';
const info=document.createElement('p');info.textContent='Consultando Transferegov...';
const search=document.createElement('input');search.type='search';search.placeholder='Pesquisar por órgão, plano ou finalidade';search.setAttribute('aria-label','Pesquisar planos fundo a fundo');search.style.cssText='width:100%;padding:12px;border:1px solid #888;border-radius:8px';
const count=document.createElement('p'),list=document.createElement('div');sec.append(title,info,search,count,list);document.body.append(sec);
const norm=x=>String(x??'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
const fmt=x=>typeof x==='number'?x.toLocaleString('pt-BR',{style:'currency',currency:'BRL'}):'Não informado';
const line=(box,label,value)=>{if(value===null||value===undefined||value==='')return;const p=document.createElement('p'),b=document.createElement('b');b.textContent=label+': ';p.append(b,document.createTextNode(String(value)));box.append(p)};
fetch(location.hostname.endsWith('.github.io') ? 'https://raw.githubusercontent.com/semciteci-campoverde/buscador-de-recursos/main/dados/fundo-a-fundo.json?t='+Date.now() : './dados/fundo-a-fundo.json',{cache:'no-cache'}).then(r=>{if(!r.ok)throw Error('Falha');return r.json()}).then(d=>{
 if(!Array.isArray(d.planos)||d.planos.length!==d.total_planos)throw Error('Dados incompletos');
 info.textContent='Fonte: Transferegov · consulta em '+new Date(d.consultado_em).toLocaleString('pt-BR',{timeZone:'America/Cuiaba'})+'. Abrange os planos deste módulo para o município, não todos os repasses fundo a fundo. Valores dos planos não comprovam pagamento.';
      if (!Number.isFinite(Date.parse(d.consultado_em)) || Date.now()-Date.parse(d.consultado_em)>30*60*60*1000) info.textContent += ' ⚠️ Dados possivelmente desatualizados: confirme na fonte oficial.';
 let link=document.createElement('a');link.href='https://api-publica.transferegov.gestao.gov.br/fundoafundo/docs';link.target='_blank';link.rel='noopener noreferrer';link.textContent='Consultar API oficial ↗';sec.insertBefore(link,search);
 info.append(' Agrupado pelo ano do início da vigência.');
 function render(){let q=norm(search.value),rows=d.planos.filter(p=>norm([p.codigo_plano_acao,p.objetivos_plano_acao,p.nome_orgao_repassador_plano_acao,p.nome_fundo_repassador_plano_acao].join(' ')).includes(q));count.textContent=rows.length+' de '+d.total_planos+' planos encontrados';list.replaceChildren();
 for(let p of rows){const el=document.createElement('details');el.className='brf-direto-item';const h=document.createElement('summary');h.textContent=(p.codigo_plano_acao||'Plano')+' · '+(p.nome_orgao_repassador_plano_acao||'Órgão não informado');const body=document.createElement('div');body.className='brf-direto-info';
 line(body,'Situação',p.situacao_plano_acao);line(body,'Início da vigência',p.data_inicio_vigencia_plano_acao);line(body,'Fim da vigência',p.data_fim_vigencia_plano_acao);line(body,'Órgão repassador',p.nome_orgao_repassador_plano_acao);line(body,'Fundo repassador',p.nome_fundo_repassador_plano_acao);line(body,'Beneficiário',p.nome_ente_recebedor_plano_acao);line(body,'Fundo vinculado',p.nome_fundo_vinculado_plano_acao);line(body,'Valor de repasse previsto no plano',fmt(p.valor_total_repasse_plano_acao));line(body,'Valor total previsto no plano',fmt(p.valor_total_plano_acao));line(body,'Objetivos',p.objetivos_plano_acao);
 const a=document.createElement('a');a.href='https://api-publica.transferegov.gestao.gov.br/fundoafundo/planos-acao?id_plano_acao='+encodeURIComponent(p.id_plano_acao);a.target='_blank';a.rel='noopener noreferrer';a.textContent='Abrir plano na fonte oficial ↗';body.append(a);el.append(h,body);window.brfAdicionarAno(list,window.brfAnoData(p.data_inicio_vigencia_plano_acao),el,!!q)}
 }search.addEventListener('input',render);render()
}).catch(()=>{info.textContent='Dados indisponíveis ou incompletos. Consulte o Transferegov; isso não significa ausência de repasses.';search.disabled=true});
})();