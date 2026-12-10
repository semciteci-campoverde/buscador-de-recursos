(() => {
'use strict';
const style=document.createElement('style');
style.textContent='.brf-grupo-secao>summary{cursor:pointer;font-size:1.35rem;font-weight:700;padding:4px 0}.brf-ano{margin:10px 0;border:1px solid #9cbdd7;border-radius:12px;background:#f1f8fc;padding:12px}.brf-ano>summary{cursor:pointer;font-weight:700}.brf-ano-list{padding-top:12px;display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,260px),1fr));gap:14px;align-items:start}.brf-ano-list>.brf-direto-item{margin:0!important;background:#fff!important;border:1px solid #d9e0e4!important;border-top:5px solid #129789!important;border-radius:14px!important;box-shadow:0 5px 0 #dfe6e8;padding:15px!important;min-height:120px}.brf-ano-list>.brf-direto-item:nth-child(4n+2){border-top-color:#e6a000!important}.brf-ano-list>.brf-direto-item:nth-child(4n+3){border-top-color:#2586ee!important}.brf-ano-list>.brf-direto-item:nth-child(4n){border-top-color:#f57500!important}.brf-ano-list>.brf-direto-item>summary{cursor:pointer;font-weight:700;color:#146a68;line-height:1.45}';
style.textContent+='.brf-ano-list>.brf-direto-item>summary strong{display:block;font-size:1.25rem;color:#129789;margin:5px 0}.brf-ano-list>.brf-direto-item>summary .brf-ver-mais{display:block;font-size:.84rem;color:#129789;margin-top:9px}';
document.head.append(style);
window.brfAnoData=value=>{const match=String(value??'').match(/(?:^|[^0-9])(19[0-9]{2}|20[0-9]{2})(?=$|[^0-9])/);return match?match[1]:''};
window.brfAdicionarAno=(list,year,record,open=false)=>{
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