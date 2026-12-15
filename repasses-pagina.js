(() => {'use strict';
const grupo=new URLSearchParams(location.search).get('origem');
const dados=window.brfRepassesDiretos;
const lista=document.getElementById('lista');
if(!dados||!['federal','estadual'].includes(grupo)||!Array.isArray(dados[grupo])){document.getElementById('erro').hidden=false;return}
document.getElementById('titulo').textContent=grupo==='federal'?'🇧🇷 Governo Federal direto':'🏛️ Governo de MT direto';
for(const item of dados[grupo]){
 const card=document.createElement('details'); const sum=document.createElement('summary');sum.textContent=item.icone+' '+item.titulo;
 const etapa=document.createElement('small');etapa.textContent=item.etapa;sum.append(etapa);card.append(sum);
 const info=document.createElement('div');info.className='info';
 for(const [label,value] of [['Órgão',item.orgao],['Instrumento',item.instrumento],['Valor',item.valor],['Situação',item.etapa],['Pagamento e previsão',item.previsao]]){const p=document.createElement('p'),b=document.createElement('strong');b.textContent=label+': ';p.append(b,document.createTextNode(value||'Não informado'));info.append(p)}
 const desc=document.createElement('p');desc.textContent=item.descricao;info.append(desc);
 const link=document.createElement('a');link.href=item.fonte;link.target='_blank';link.rel='noopener noreferrer';link.textContent='Abrir fonte oficial ↗';info.append(link);card.append(info);lista.append(card);
}
})();