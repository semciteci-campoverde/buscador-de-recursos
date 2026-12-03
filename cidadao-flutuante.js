(() => {
  'use strict';
  function montar(){
    if(document.getElementById('brf-cidadao-flutuante')) return;
    const b=document.createElement('button');
    b.id='brf-cidadao-flutuante'; b.type='button';
    b.innerHTML='🏅 <span>Títulos de Cidadão<br><b>Campo-Verdense</b></span>';
    b.onclick=()=>{
      if(document.getElementById('brf-cidadao-direto')) return;
      const m=document.createElement('div');m.id='brf-cidadao-direto';
      m.innerHTML='<section><button class="x" aria-label="Fechar">×</button><h2>🏅 Títulos de Cidadão Campo-Verdense</h2><p>Consulta oficial de títulos concedidos pela Câmara Municipal de Campo Verde.</p><details open><summary><b>Projeto de Decreto Legislativo nº 1/2026</b><span>Concede Título de Cidadão Campo-Verdense</span></summary><div><p><b>Autoria:</b> coletiva — os 13 vereadores da legislatura.</p><p><b>Registro:</b> matéria nº 7355 no SAPL. A ordem do dia da Câmara registra aprovação por unanimidade.</p><a target="_blank" rel="noopener" href="https://sapl.campoverde.mt.leg.br/materia/7355">Abrir matéria oficial ↗</a> <a target="_blank" rel="noopener" href="https://sapl.campoverde.mt.leg.br/sessao/488/ordemdia">Abrir ordem do dia ↗</a></div></details><a class="todos" target="_blank" rel="noopener" href="https://sapl.campoverde.mt.leg.br/norma/pesquisar?ano=&assuntos=&data_0=&data_1=&data_publicacao_0=&data_publicacao_1=&ementa=&numero=&salvar=Pesquisar&tipo=">Consultar todos os títulos no SAPL ↗</a></section>';
      document.body.appendChild(m);
      m.querySelector('.x').onclick=()=>m.remove();
      m.onclick=e=>{if(e.target===m)m.remove()};
    };
    document.body.appendChild(b);
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',montar,{once:true});else montar();
  setTimeout(montar,1000);
})();