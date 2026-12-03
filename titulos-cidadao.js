(() => {
  'use strict';
  const autores = ['Silvio Eventos','Clênio Joaquim','Dr. Gediel','Fabiano Teruel','Janaina Nordestina','João Fique Frio','Miguel De Paula','Paulinho da Fartura','Professora Socorro','Prof. Fabio Alves','Rosangela Contadora','Zé Barbeiro','Zézinho da Farmacia'];
  const nomes = () => {
    const root = document.getElementById('root');
    if (!root) return '';
    const achado = root.innerText.match(/Olá,\s*([^!]+)!/);
    return achado ? achado[1].trim() : '';
  };
  const montar = () => {
    try {
      if (document.getElementById('brf-titulos-cidadao')) return true;
      const nome = nomes();
      if (!nome || !autores.some(a => a.toLowerCase() === nome.toLowerCase())) return false;
      const referencia = document.getElementById('brf-parceiros-atuacao');
      if (!referencia) return false;
      const painel = document.createElement('section');
      painel.id = 'brf-titulos-cidadao';
      painel.innerHTML = '<h2>🏅 Títulos de Cidadão Campo-Verdense</h2><p>Registro oficial de homenagem em que <b>'+nome.replace(/[&<>]/g,'')+'</b> consta como coautor.</p><details open><summary><b>Projeto de Decreto Legislativo nº 1/2026</b><span>Concede Título de Cidadão Campo-Verdense</span></summary><div><p><b>Autoria:</b> coletiva — os 13 vereadores da legislatura, incluindo '+nome.replace(/[&<>]/g,'')+'.</p><p><b>Matéria:</b> Projeto de Decreto Legislativo nº 1 de 2026.</p><p><b>Situação a conferir:</b> a ordem do dia da Câmara registra aprovação por unanimidade. A identificação dos homenageados deve ser conferida no texto original e na norma publicada.</p><a href="https://sapl.campoverde.mt.leg.br/materia/7355" target="_blank" rel="noopener">Abrir matéria oficial no SAPL ↗</a> <a href="https://sapl.campoverde.mt.leg.br/sessao/488/ordemdia" target="_blank" rel="noopener">Abrir ordem do dia ↗</a></div></details><p class="brf-titulo-nota">Para não omitir ninguém, a lista nominal de agraciados só será exibida após leitura do texto oficial de cada decreto legislativo.</p>';
      referencia.insertAdjacentElement('afterend', painel);
      return true;
    } catch (erro) { console.warn('Título de cidadão indisponível.', erro); return true; }
  };

  function montarAtalhoPautas() {
    try {
      if (document.getElementById('brf-atalho-titulos')) return true;
      const candidatos = Array.from(document.querySelectorAll('#root *')).filter(el => el.textContent.trim().includes('Moções (homenagens)')).sort((a,b) => a.textContent.length - b.textContent.length);
      const ancora = candidatos[0] ? (candidatos[0].closest('button,a') || candidatos[0]) : null;
      if (!ancora) return false;
      const botao = document.createElement('button');
      botao.type = 'button';
      botao.id = 'brf-atalho-titulos';
      botao.innerHTML = '🏅 Títulos de Cidadão <b>oficiais</b>';
      botao.addEventListener('click', () => {
        let modal = document.getElementById('brf-modal-titulos');
        if (!modal) {
          modal = document.createElement('div');
          modal.id = 'brf-modal-titulos';
          modal.innerHTML = '<div class="brf-modal-caixa" role="dialog" aria-modal="true"><button class="brf-modal-fechar" aria-label="Fechar">×</button><h2>🏅 Títulos de Cidadão Campo-Verdense</h2><p>Matérias oficiais localizadas no SAPL da Câmara. Os nomes dos agraciados devem ser conferidos no texto original de cada decreto para não haver omissões.</p><details open><summary><b>Projeto de Decreto Legislativo nº 1/2026</b><span>Concede Título de Cidadão Campo-Verdense</span></summary><div><p><b>Autoria:</b> coletiva — Silvio Eventos, Clênio Joaquim, Dr. Gediel, Fabiano Teruel, Janaina Nordestina, João Fique Frio, Miguel De Paula, Paulinho da Fartura, Professora Socorro, Prof. Fabio Alves, Rosangela Contadora, Zé Barbeiro e Zézinho da Farmacia.</p><p><b>Registro:</b> matéria nº 7355 no SAPL; a ordem do dia registra aprovação por unanimidade.</p><a target="_blank" rel="noopener" href="https://sapl.campoverde.mt.leg.br/materia/7355">Abrir matéria oficial ↗</a> <a target="_blank" rel="noopener" href="https://sapl.campoverde.mt.leg.br/sessao/488/ordemdia">Abrir ordem do dia ↗</a></div></details><a class="brf-modal-pesquisa" target="_blank" rel="noopener" href="https://sapl.campoverde.mt.leg.br/norma/pesquisar?ano=&assuntos=&data_0=&data_1=&data_publicacao_0=&data_publicacao_1=&ementa=&numero=&salvar=Pesquisar&tipo=">Consultar todos os títulos no SAPL ↗</a></div>';
          document.body.appendChild(modal);
          modal.querySelector('.brf-modal-fechar').addEventListener('click', () => modal.remove());
          modal.addEventListener('click', e => { if (e.target === modal) modal.remove(); });
        }
      });
      ancora.insertAdjacentElement('afterend', botao);
      return true;
    } catch (erro) { console.warn('Atalho de títulos indisponível.', erro); return true; }
  }

  window.addEventListener('load', () => {
    let n=0;
    const timer=setInterval(() => { const card=montar(); const atalho=montarAtalhoPautas(); if ((card && atalho) || ++n >= 18) clearInterval(timer); }, 500);
  }, {once:true});
})();