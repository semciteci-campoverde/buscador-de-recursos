/* Painel interno de detalhes: preserva todos os cards e abre no próprio painel. */
(()=> {
 const dados={
 "clenio-joaquim":["Clênio Joaquim","PSDB",77],
 "dr-gediel":["Dr. Gediel","REPUBLICANOS",79],
 "fabiano-teruel":["Fabiano Teruel","PSDB",78],
 "janaina-nordestina":["Janaina Nordestina","PSDB",69],
 "joao-fique-frio":["João Fique Frio","PL",40],
 "miguel-de-paula":["Miguel De Paula","REPUBLICANOS",68],
 "paulinho-da-fartura":["Paulinho da Fartura","MDB",70],
 "professora-socorro":["Professora Socorro","MDB",53],
 "prof-fabio-alves":["Prof. Fabio Alves","UNIÃO",71],
 "rosangela-contadora":["Rosangela Contadora","PSB",81],
 "silvio-eventos":["Silvio Eventos","UNIÃO",8],
 "ze-barbeiro":["Zé Barbeiro","PP",18],
 "zezinho-da-farmacia":["Zézinho da Farmácia","UNIÃO",80]
 };
 function abrir(slug,card){
   const dadosV=dados[slug]; if(!dadosV) return;
   document.getElementById("brf-painel-vereador")?.remove();
   const [nome,partido,perfil]=dadosV;
   const painel=document.createElement("section");
   painel.id="brf-painel-vereador";
   painel.style.cssText="grid-column:1/-1;background:#fff;border:3px solid #087dbe;border-top:9px solid #087dbe;border-radius:18px;padding:22px;margin:8px 0 16px;box-shadow:0 8px 20px rgba(0,0,0,.12);font-family:inherit;color:#14243e";
   painel.innerHTML='<div style="display:flex;justify-content:space-between;gap:12px;align-items:flex-start;flex-wrap:wrap"><div><span style="display:inline-block;background:#087dbe;color:#fff;border-radius:999px;padding:5px 12px;font-weight:800">'+partido+'</span><h2 style="font-size:28px;margin:10px 0 4px">'+nome+'</h2><p style="margin:0">Painel de atuação legislativa — Câmara Municipal de Campo Verde</p></div><button type="button" id="brf-fechar-vereador" style="cursor:pointer;border:0;border-radius:9px;padding:10px 14px;font-weight:800;background:#eef5fb;color:#084e82">Fechar ×</button></div><div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:12px;margin-top:18px"><div style="background:#f2f8ff;border-top:6px solid #1686ed;border-radius:12px;padding:14px"><b>📜 Atuação na Câmara</b><br><span style="font-size:14px">Projetos de lei, indicações, requerimentos, moções e demais proposições oficiais.</span></div><div style="background:#f2fff7;border-top:6px solid #00a65a;border-radius:12px;padding:14px"><b>⚖️ Autor e coautor</b><br><span style="font-size:14px">A autoria e as coautorias devem ser conferidas em cada matéria oficial do SAPL.</span></div><div style="background:#fff9ed;border-top:6px solid #e99b00;border-radius:12px;padding:14px"><b>🏅 Homenagens e títulos</b><br><span style="font-size:14px">Moções de aplauso e títulos de cidadão, quando houver registro oficial.</span></div></div><div style="margin-top:18px"><a target="_blank" rel="noopener" href="https://sapl.campoverde.mt.leg.br/parlamentar/'+perfil+'" style="display:inline-block;background:#087dbe;color:#fff;text-decoration:none;border-radius:10px;padding:13px 16px;font-weight:900">Abrir todas as ações oficiais no SAPL</a></div><p style="font-size:13px;color:#526579;margin:14px 0 0">Fonte: SAPL da Câmara Municipal. O painel preserva a distinção entre proposição, autoria, tramitação e lei.</p>';
   const alvo=card.closest("div");
   if(alvo?.parentElement) alvo.parentElement.insertBefore(painel,alvo.nextSibling); else document.getElementById("root")?.appendChild(painel);
   painel.querySelector("#brf-fechar-vereador")?.addEventListener("click",()=>painel.remove());
   painel.scrollIntoView({behavior:"smooth",block:"start"});
 }
 document.addEventListener("click",e=>{
   let no=e.target;
   while(no && no!==document.body){
     const texto=(no.innerText||no.textContent||"").trim();
     const achado=Object.entries(dados).find(([,d])=>texto.includes(d[0])&&texto.includes("Toque para abrir")&&texto.length<900);
     if(achado){
       e.preventDefault();e.stopImmediatePropagation();abrir(achado[0],no);return;
     }
     no=no.parentElement;
   }
 },true);
})();