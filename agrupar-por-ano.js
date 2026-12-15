(() => {
'use strict';
const style=document.createElement('style');
style.textContent='.brf-grupo-secao>summary{cursor:pointer;font-size:1.35rem;font-weight:700;padding:4px 0}.brf-ano{margin:10px 0;border:1px solid #9cbdd7;border-radius:12px;background:#f1f8fc;padding:12px}.brf-ano>summary{cursor:pointer;font-weight:700}.brf-ano-list{padding-top:12px;display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,260px),1fr));gap:14px;align-items:start}.brf-ano-list>.brf-direto-item{margin:0!important;background:#fff!important;border:1px solid #d9e0e4!important;border-top:5px solid #129789!important;border-radius:14px!important;box-shadow:0 5px 0 #dfe6e8;padding:15px!important;min-height:120px}.brf-ano-list>.brf-direto-item:nth-child(4n+2){border-top-color:#e6a000!important}.brf-ano-list>.brf-direto-item:nth-child(4n+3){border-top-color:#2586ee!important}.brf-ano-list>.brf-direto-item:nth-child(4n){border-top-color:#f57500!important}.brf-ano-list>.brf-direto-item>summary{cursor:pointer;font-weight:700;color:#146a68;line-height:1.45}';
style.textContent+='.brf-ano-list>.brf-direto-item>summary strong{display:block;font-size:1.25rem;color:#129789;margin:5px 0}.brf-ano-list>.brf-direto-item>summary .brf-ver-mais{display:block;font-size:.84rem;color:#129789;margin-top:9px}';
style.textContent+=`
.brf-grade-consultas{max-width:none;margin:24px clamp(12px,2vw,32px);display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px;align-items:start;padding:0 12px}
.brf-grade-consultas>.brf-grupo-secao{box-sizing:border-box;width:100%;max-width:none!important;margin:0!important;min-height:190px;background:#fff!important;border:1px solid #e1e6e6!important;border-top:6px solid var(--brf-cor,#129789)!important;border-radius:16px!important;box-shadow:0 7px 0 #d5dddd;padding:20px!important}
.brf-grade-consultas>.brf-grupo-secao:nth-child(7n+2){--brf-cor:#e6a000}.brf-grade-consultas>.brf-grupo-secao:nth-child(7n+3){--brf-cor:#2586ee}.brf-grade-consultas>.brf-grupo-secao:nth-child(7n+4){--brf-cor:#f57500}.brf-grade-consultas>.brf-grupo-secao:nth-child(7n+5){--brf-cor:#8342e8}.brf-grade-consultas>.brf-grupo-secao:nth-child(7n+6){--brf-cor:#00a761}.brf-grade-consultas>.brf-grupo-secao:nth-child(7n+7){--brf-cor:#d62381}
.brf-grade-consultas>.brf-grupo-secao[open]{grid-column:1/-1}
.brf-grade-consultas>.brf-grupo-secao>summary{list-style:none;font-size:1.27rem;line-height:1.35;color:#202322;min-height:115px}
.brf-grade-consultas>.brf-grupo-secao>summary::-webkit-details-marker{display:none}
.brf-grade-consultas>.brf-grupo-secao>summary::after{content:"▼ Toque para ver mais";display:block;color:var(--brf-cor,#129789);font-size:.85rem;font-weight:700;margin-top:16px}
.brf-grade-consultas>.brf-grupo-secao[open]>summary{min-height:0}
.brf-grade-consultas>.brf-grupo-secao[open]>summary::after{content:"▲ Toque para recolher"}
.brf-grade-anos{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px;margin-top:18px;align-items:start}
.brf-grade-anos>.brf-ano{margin:0;padding:18px;background:#fff;border:1px solid #dfe5e8;border-top:5px solid #129789;border-radius:14px;box-shadow:0 5px 0 #dfe6e8;min-height:105px}
.brf-grade-anos>.brf-ano:nth-child(4n+2){border-top-color:#e6a000}.brf-grade-anos>.brf-ano:nth-child(4n+3){border-top-color:#2586ee}.brf-grade-anos>.brf-ano:nth-child(4n){border-top-color:#f57500}
.brf-grade-anos>.brf-ano>summary{font-size:1.1rem;line-height:1.4;color:#146a68}
.brf-grade-anos>.brf-ano[open]{grid-column:1/-1}
@media(max-width:850px){.brf-grade-consultas,.brf-grade-anos{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media(max-width:560px){.brf-grade-consultas,.brf-grade-anos{grid-template-columns:1fr}}
`;
document.head.append(style);
document.addEventListener('DOMContentLoaded',()=>{
 const ids=['brf-consulta-municipal','brf-transferencias-especiais','brf-fundo-a-fundo','brf-convenios-estaduais','brf-propostas-federais','brf-instrumentos-federais','brf-despesas-camara','brf-transferencias-tesouro','brf-mapa-fontes','brf-modelos-documentos','brf-loa'];
 const sections=ids.map(id=>document.getElementById(id)).filter(Boolean);
 if(!sections.length)return;
 const grid=document.createElement('div');grid.className='brf-grade-consultas';sections[0].before(grid);sections.forEach(section=>grid.append(section));
});
window.brfAnoData=value=>{const match=String(value??'').match(/(?:^|[^0-9])(19[0-9]{2}|20[0-9]{2})(?=$|[^0-9])/);return match?match[1]:''};
window.brfAdicionarAno=(list,year,record,open=false)=>{
 list.classList.add('brf-grade-anos');
 const y=/^(19|20)[0-9]{2}$/.test(String(year??''))?String(year):'';
 let group=Array.from(list.children).find(el=>el.dataset.brfAno===y);
 if(!group){
  group=document.createElement('details');group.className='brf-ano';group.dataset.brfAno=y;group.open=open;
  const summary=document.createElement('summary');summary.textContent=y?'Ano '+y:'Ano não informado';
  const records=document.createElement('div');records.className='brf-ano-list';group.append(summary,records);
  const next=Array.from(list.children).find(el=>y && (!el.dataset.brfAno || Number(el.dataset.brfAno)<Number(y)));
  list.insertBefore(group,next||null);
 }
 const head=record.querySelector(':scope > summary');
 if(head){
  const text=head.textContent, match=text.match(/R\$\s*[\d.,]+/);
  if(match){head.replaceChildren(document.createTextNode(text.slice(0,match.index)));const strong=document.createElement('strong');strong.textContent=match[0];head.append(strong,document.createTextNode(text.slice(match.index+match[0].length)));}
  const more=document.createElement('span');more.className='brf-ver-mais';more.textContent='▼ Toque para ver mais';head.append(more);
 }
 group.querySelector('.brf-ano-list').append(record);
};
})();