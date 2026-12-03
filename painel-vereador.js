/* Abre detalhes no próprio painel, preservando todos os cards existentes. */
(()=> {
const dados={"Clênio Joaquim":["PSDB",77],"Dr. Gediel":["REPUBLICANOS",79],"Fabiano Teruel":["PSDB",78],"Janaina Nordestina":["PSDB",69],"João Fique Frio":["PL",40],"Miguel De Paula":["REPUBLICANOS",68],"Paulinho da Fartura":["MDB",70],"Professora Socorro":["MDB",53],"Prof. Fabio Alves":["UNIÃO",71],"Rosangela Contadora":["PSB",81],"Silvio Eventos":["UNIÃO",8],"Zé Barbeiro":["PP",18],"Zézinho da Farmacia":["UNIÃO",80],"Zézinho da Farmácia":["UNIÃO",80]};
function mostrar(nome,card){
 const item=dados[nome];if(!item)return;
 document.getElementById("brf-painel-vereador")?.remove();
 const p=document.createElement("section");p.id="brf-painel-vereador";
 p.style.cssText="grid-column:1/-1;background:#fff;border:3px solid #087dbe;border-top:9px solid #087dbe;border-radius:18px;padding:22px;margin:10px 0 18px;box-shadow:0 8px 20px rgba(0,0,0,.12);color:#14243e;font-family:inherit";
 p.innerHTML='<button type="button" style="float:right;cursor:pointer;border:0;border-radius:8px;padding:9px 13px;font-weight:800" aria-label="Fechar">Fechar ×</button><span style="background:#087dbe;color:#fff;padding:5px 12px;border-radius:99px;font-weight:800">'+item[0]+'</span><h2 style="margin:12px 0 5px;font-size:28px">'+nome+'</h2><p style="margin:0 0 16px">Painel de atuação legislativa na Câmara Municipal de Campo Verde.</p><div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:12px"><div style="background:#f2f8ff;border-top:6px solid #1686ed;border-radius:12px;padding:14px"><b>📜 Ações na Câmara</b><br><span style="font-size:14px">Projetos de lei, indicações, requerimentos, moções e demais proposições.</span></div><div style="background:#f2fff7;border-top:6px solid #00a65a;border-radius:12px;padding:14px"><b>⚖️ Autor e coautor</b><br><span style="font-size:14px">Confira autoria e coautoria em cada matéria oficial.</span></div><div style="background:#fff9ed;border-top:6px solid #e99b00;border-radius:12px;padding:14px"><b>🏅 Homenagens</b><br><span style="font-size:14px">Moções e títulos quando registrados no SAPL.</span></div></div><a target="_blank" rel="noopener" href="https://sapl.campoverde.mt.leg.br/parlamentar/'+item[1]+'" style="display:inline-block;margin-top:18px;background:#087dbe;color:#fff;text-decoration:none;padding:13px 16px;border-radius:10px;font-weight:900">Abrir todas as ações oficiais no SAPL</a><p style="font-size:13px;color:#526579">Fonte oficial: SAPL da Câmara Municipal de Campo Verde.</p>';
 const cardPai=card.parentElement; if(cardPai)cardPai.insertBefore(p,card.nextSibling);else document.getElementById("root")?.appendChild(p);
 p.querySelector("button")?.addEventListener("click",()=>p.remove());p.scrollIntoView({behavior:"smooth",block:"start"});
}
function ligar(){
 document.querySelectorAll('div[style*="cursor: pointer"]').forEach(card=>{
  if(card.dataset.brfLigado)return;
  const texto=(card.innerText||"").trim();
  const nome=Object.keys(dados).find(n=>texto.includes(n));
  if(!nome)return;
  card.dataset.brfLigado="1";card.addEventListener("click",e=>{e.preventDefault();e.stopImmediatePropagation();mostrar(nome,card)},true);
 });
}
new MutationObserver(ligar).observe(document.documentElement,{childList:true,subtree:true});
setInterval(ligar,500);if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",ligar);else ligar();
})();