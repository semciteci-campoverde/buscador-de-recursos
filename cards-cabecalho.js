(() => {
  'use strict';
  const cards = [
    {chave:'13 vereadores', titulo:'👥 13 vereadores', texto:'Relação de vereadores da legislatura exibida no painel. Ao abrir um nome, o painel mostra pautas, autorias, coautorias e as parcerias legislativas registradas.', detalhe:'<h3>Vereadores no painel</h3><ul><li>Clênio Joaquim</li><li>Miguel de Paula</li><li>Professora Socorro</li><li>Prof. Fabio Alves</li><li>Rosangela Contadora</li><li>Silvio Eventos</li><li>Zé Barbeiro</li><li>Zézinho da Farmacia</li><li>Dr. Gediel</li><li>Fabiano Teruel</li><li>Janaina Nordestina</li><li>João Fique Frio</li><li>Paulinho da Fartura</li></ul><p>Abra um card de vereador para acessar suas pautas, autorias, coautorias e parceiros legislativos.</p>',fonte:'https://sapl.campoverde.mt.leg.br/'},
    {chave:'1095 proposições', titulo:'📜 1.095 proposições no SAPL (2025–2026)', texto:'Total de matérias usadas pelo painel para organizar as pautas: projetos, indicações, requerimentos, moções e outras proposições. O dado deve ser conferido na fonte oficial, pois novas matérias podem ser cadastradas.', detalhe:'<h3>O que entra nessa contagem</h3><ul><li>Projetos de lei e decretos legislativos</li><li>Indicações e requerimentos</li><li>Moções, títulos e matérias coletivas</li></ul><p>Use os filtros de tema em “Pautas na Câmara” para ver as matérias e abrir a fonte oficial de cada uma.</p>',fonte:'https://sapl.campoverde.mt.leg.br/materia/pesquisar-materia?ano=&autoria__autor=&autoria__autor__tipo=&data_apresentacao_0=&data_apresentacao_1=&data_publicacao_0=&data_publicacao_1=&em_tramitacao=&ementa=&local_origem_externa=&materiaassunto__assunto=&numero=&numero_protocolo=&o=&relatoria__parlamentar_id=&salvar=Pesquisar&tipo=&tramitacao__status=&tramitacao__unidade_tramitacao_destino='},
    {chave:'R$ 14,1 mi aceitos', titulo:'⚡ R$ 14,1 mi aceitos em Pix (2021–2026)', texto:'Refere-se a emendas especiais/Pix aceitas no período informado. Aceite ou plano de ação não significa que o recurso já foi pago, executado ou que a obra foi concluída.', detalhe:'<h3>Como interpretar o valor aceito</h3><ol><li>O parlamentar indica a emenda.</li><li>O município apresenta ou aceita o plano de ação.</li><li>O órgão competente analisa e formaliza.</li><li>O pagamento e a execução precisam ser conferidos separadamente.</li></ol><p>Portanto, “aceito” não é sinônimo de dinheiro na conta nem de obra concluída.</p>',fonte:'https://www.gov.br/transferegov/pt-br/transferencias-especiais'},
    {chave:'R$ 11,9 mi pendentes', titulo:'🛫 R$ 11,9 mi pendentes nas Pix de 2021–2025', texto:'Valor indicado como pendente nas emendas especiais do período. É necessário verificar, em cada lançamento, se há impedimento técnico, plano de ação, ordem de pagamento, execução ou prestação de contas.', detalhe:'<h3>O que pode deixar uma Pix pendente</h3><ul><li>Plano de ação pendente ou em ajuste</li><li>Impedimento técnico ou documental</li><li>Ordem de pagamento ainda não emitida</li><li>Execução ou prestação de contas em fase posterior</li></ul><p>Abra os lançamentos de repasses e confira o registro individual antes de atribuir valor à Prefeitura ou a qualquer parlamentar.</p>',fonte:'https://www.gov.br/transferegov/pt-br/transferencias-especiais'}
  ];
  function abrir(item) {
    document.getElementById('brf-detalhe-cabecalho')?.remove();
    const modal=document.createElement('div');
    modal.id='brf-detalhe-cabecalho';
    const regra=item.chave.includes('Pix')?'<div class="brf-detalhe-regra"><b>Leitura segura:</b> aceite, pagamento e execução são etapas diferentes; confira cada lançamento individual.</div>':'';
    modal.innerHTML='<div class="brf-detalhe-caixa" role="dialog" aria-modal="true"><button aria-label="Fechar" class="brf-detalhe-fechar">×</button><h2>'+item.titulo+'</h2><p>'+item.texto+'</p><div class="brf-detalhe-conteudo">'+item.detalhe+'</div>'+regra+'<a target="_blank" rel="noopener" href="'+item.fonte+'">Abrir fonte oficial ↗</a></div>';
    document.body.appendChild(modal);
    modal.querySelector('.brf-detalhe-fechar').onclick=()=>modal.remove();
    modal.onclick=e=>{if(e.target===modal)modal.remove()};
  }
  function montar() {
    try {
      const root=document.getElementById('root'); if(!root)return false;
      let achados=0;
      cards.forEach(item => {
        const folha=Array.from(root.querySelectorAll('*')).find(el => el.textContent.trim().toLowerCase().includes(item.chave.toLowerCase()) && el.children.length===0);
        if(!folha)return;
        const alvo=folha.closest('a,button') || folha.parentElement;
        if(!alvo || alvo.dataset.brfDetalhe) return;
        alvo.dataset.brfDetalhe='1'; alvo.classList.add('brf-cabecalho-clicavel'); alvo.setAttribute('role','button'); alvo.tabIndex=0;
        const acao=e=>{e.preventDefault();e.stopPropagation();abrir(item)};
        alvo.addEventListener('click',acao,true);
        alvo.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();abrir(item)}});
        achados++;
      });
      return achados===cards.length;
    } catch(erro){console.warn('Detalhes do cabeçalho indisponíveis.',erro);return true}
  }
  window.addEventListener('load',()=>{let n=0;const t=setInterval(()=>{if(montar()||++n>=16)clearInterval(t)},500)},{once:true});
})();