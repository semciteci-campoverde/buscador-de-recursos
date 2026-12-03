(() => {
  'use strict';
  function montar() {
    try {
      if (document.getElementById('brf-marca-unica')) return;
      const root=document.getElementById('root');
      if (!root || !root.children.length) return false;
      const marca=document.createElement('header');
      marca.id='brf-marca-unica';
      marca.innerHTML='<img src="./favicon.svg" alt="Logo BRF"><div><strong>BRF <span>Buscador de Recursos</span></strong><small>para Vereadores</small><em>App desenvolvido por Rigoberto Ximenes Lopes</em></div>';
      root.insertAdjacentElement('afterbegin',marca);
      return true;
    } catch (erro) { console.warn('Marca BRF indisponível.', erro); return true; }
  }
  window.addEventListener('load',()=>{let n=0;const t=setInterval(()=>{if(montar()||++n>=12)clearInterval(t)},500)},{once:true});
})();