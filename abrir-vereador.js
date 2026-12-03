/* Abertura independente do painel individual do vereador. */
(()=> {
  const nomes={
    "clenio-joaquim":"Clênio Joaquim","miguel-de-paula":"Miguel De Paula",
    "professora-socorro":"Professora Socorro","prof-fabio-alves":"Prof. Fabio Alves",
    "rosangela-contadora":"Rosangela Contadora","silvio-eventos":"Silvio Eventos",
    "ze-barbeiro":"Zé Barbeiro","zezinho-da-farmacia":"Zézinho da Farmacia",
    "dr-gediel":"Dr. Gediel","fabiano-moura":"Fabiano Moura",
    "janaina-riva":"Janaina Riva","joao-pedro":"João Pedro","paulinho":"Paulinho"
  };
  const slug=new URLSearchParams(window.location.search).get("vereador");
  const nome=nomes[slug];
  if(!nome) return;
  let concluido=false, tentativas=0;
  function abrir(){
    if(concluido) return;
    tentativas++;
    const raiz=document.getElementById("root");
    if(!raiz) return;
    const candidatos=[...raiz.querySelectorAll("div,button")].filter(el=>{
      const texto=(el.innerText||"").trim();
      return texto.includes(nome)&&texto.includes("Toque para abrir")&&texto.length<750;
    });
    const card=candidatos.sort((a,b)=>(a.innerText||"").length-(b.innerText||"").length)[0];
    if(card){
      card.dispatchEvent(new MouseEvent("click",{bubbles:true,cancelable:true,view:window}));
      concluido=true;
      observador.disconnect();
      clearInterval(relogio);
    }
    if(tentativas>120){ observador.disconnect(); clearInterval(relogio); }
  }
  const observador=new MutationObserver(abrir);
  observador.observe(document.documentElement,{childList:true,subtree:true});
  const relogio=setInterval(abrir,100);
  window.addEventListener("load",abrir,{once:true});
})();