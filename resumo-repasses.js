(() => {
  'use strict';
  function abrir(grupo) {
    const painel = document.getElementById('brf-diretos-seguros');
    if (!painel) return;
    const botao = painel.querySelector('[data-grupo="'+grupo+'"]');
    if (botao) botao.click();
    painel.scrollIntoView({behavior:'smooth', block:'start'});
  }
  function montar() {
    try {
      if (document.getElementById('brf-resumo-diretos')) return true;
      const titulo = Array.from(document.querySelectorAll('#root *')).find(el => el.children.length === 0 && el.textContent.trim().includes('Todas as emendas destinadas a Campo Verde'));
      if (!titulo || !document.getElementById('brf-diretos-seguros')) return false;
      const resumo = document.createElement('section');
      resumo.id = 'brf-resumo-diretos';
      resumo.innerHTML = '<div class="brf-resumo-cab"><h3>🏛️ Repasses diretos para Campo Verde</h3><p>Valores enviados pela União e pelo Governo de Mato Grosso, sem deputado ou senador como autor.</p></div><div class="brf-resumo-grid"><button type="button" data-grupo="federal"><span>🇧🇷 Governo Federal direto</span><b>R$ 27.693.849,46</b><small>4 lançamentos · valores em etapas distintas</small><em>Ver detalhes e pagamentos →</em></button><button type="button" data-grupo="estadual"><span>🏛️ Governo de MT direto</span><b>R$ 8.316.978,59</b><small>5 lançamentos · valores em etapas distintas</small><em>Ver detalhes e pagamentos →</em></button></div><p class="brf-resumo-nota">Não se soma automaticamente pactuado, previsto e recebido: cada etapa está detalhada ao abrir o card.</p>';
      titulo.parentElement.insertAdjacentElement('afterend', resumo);
      resumo.querySelectorAll('[data-grupo]').forEach(b => b.addEventListener('click', () => abrir(b.dataset.grupo)));
      return true;
    } catch (erro) { console.warn('Resumo de repasses indisponível.', erro); return true; }
  }
  window.addEventListener('load', () => {
    let n=0; const timer=setInterval(() => { if (montar() || ++n>=14) clearInterval(timer); }, 500);
  }, {once:true});
})();