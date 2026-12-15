(() => {
  'use strict';
  const fontes = {
    federal: [
      {icone:'🏫', titulo:'Creche Tipo 1 — Greenville II', orgao:'FNDE / Ministério da Educação', instrumento:'Termo de compromisso nº 960899', valor:'R$ 5.625.264,93 pactuados', etapa:'Em execução — conferir liberações', previsao:'Pagamento: consultar as liberações no instrumento', descricao:'Construção de creche. Transferência federal direta para Campo Verde, fora de emenda parlamentar.', fonte:'https://transparencia.campoverde.mt.gov.br/Convenios/Convenios--acordos-repassados/6/'},
      {icone:'🛣️', titulo:'Manutenção de estradas vicinais', orgao:'MAPA / Governo Federal', instrumento:'Convênio federal', valor:'R$ 20.900.000,00 pactuados', etapa:'Em execução — validar saldo e pagamentos', previsao:'Pagamento: confirmar no registro oficial do convênio', descricao:'Apoio federal às estradas rurais. Valor pactuado é acordo; só divulgar como recebido após a confirmação de pagamento.', fonte:'https://portaldatransparencia.gov.br/download-de-dados/'},
      {icone:'🩺', titulo:'Vigilância em Saúde 2026', orgao:'Fundo Nacional de Saúde', instrumento:'Transferência fundo a fundo', valor:'R$ 168.584,53 previstos', etapa:'Previsto — confirmar pagamento no FNS', previsao:'Previsão: consultar a ordem bancária ou extrato do Fundo Municipal de Saúde', descricao:'Transferência federal ao Fundo Municipal de Saúde. Previsão não equivale a valor já creditado.', fonte:'https://www.gov.br/saude/pt-br/composicao/seidigi/fundo-nacional-de-saude'},
      {icone:'🏗️', titulo:'Pavimentação e drenagem urbana', orgao:'Ministério da Integração e do Desenvolvimento Regional', instrumento:'Convênio MIDR nº 913109', valor:'R$ 1.000.000,00 pactuados', etapa:'Cláusula suspensiva — verificar situação atual', previsao:'Pagamento: depende da superação das condições do instrumento', descricao:'Instrumento federal de infraestrutura. Pactuado, liberado, pago e concluído são etapas distintas.', fonte:'https://portaldatransparencia.gov.br/download-de-dados/'}
    ],
    estadual: [
      {icone:'🩺', titulo:'Atenção primária à saúde — dezembro de 2026', orgao:'Fundo Estadual de Saúde / SES-MT', instrumento:'Portaria nº 0870/2026/GBSES, publicada em 07/12/2026', valor:'R$ 98.844,00 para Campo Verde — competência dezembro/2026', etapa:'Repasse ordenado — pagamento não confirmado', previsao:'Consultar recebimento no Fundo Municipal de Saúde.', descricao:'Cofinanciamento estadual da atenção primária. Valor mensal do anexo: equipes de saúde da família, agentes comunitários rurais e saúde bucal. Não somar novamente o mesmo repasse.', fonte:'https://iomat.mt.gov.br/portal/edicoes/download/19470#page=81'},
      {icone:'🏫', titulo:'Quadra e adequações — Escola Estadual Adib Ayesh', orgao:'SEDUC / Governo de Mato Grosso', instrumento:'Convênio nº 2190/2026 — 01/07/2026', valor:'R$ 2.355.659,65 estaduais + R$ 9.460,48 de contrapartida = R$ 2.365.120,13 pactuados', etapa:'Pactuado; portal registra R$ 188.452,77 recebidos', previsao:'Vigência informada até 31/12/2027; conferir pagamentos posteriores e aditivos.', descricao:'Construção de quadra poliesportiva e adequações. O valor recebido consta do portal municipal, que pode ser atualizado; não representa o total do convênio.', fonte:'https://transparencia.campoverde.mt.gov.br/Convenios/Convenios--acordos-repassados/Convenio-21902026-2033'},
      {icone:'🏥', titulo:'Saúde hospitalar — dezembro de 2026', orgao:'Fundo Estadual de Saúde / SES-MT', instrumento:'Portaria nº 0868/2026/GBSES, publicada em 07/12/2026', valor:'R$ 400.000,00 para Campo Verde — competência dezembro/2026', etapa:'Repasse ordenado — pagamento não confirmado', previsao:'Consultar o crédito junto ao Fundo Municipal de Saúde; a portaria não comprova recebimento.', descricao:'Cofinanciamento estadual do custeio da atenção hospitalar de referência, com indicação do Hospital Municipal Coração de Jesus no anexo. Recurso mensal; não somar novamente a registros da mesma competência.', fonte:'https://iomat.mt.gov.br/portal/edicoes/download/19470#page=77'},
      {icone:'🎄', titulo:'Natal Luz de Campo Verde 2026', orgao:'SEDEC / Governo de Mato Grosso — recurso próprio da secretaria', instrumento:'Convênio nº 2367/2026 — assinado em 09/12/2026; publicado em 10/12/2026', valor:'R$ 599.338,28 estaduais + R$ 3.888,86 de contrapartida municipal = R$ 603.227,14 pactuados', etapa:'Pactuado — pagamento não confirmado', previsao:'Vigência no SIGCon até 30/03/2027. O extrato não comprova pagamento; consultar liberação e execução.', descricao:'Decoração natalina e iluminação de praças, avenidas e logradouros. Origem: recursos próprios da SEDEC. Valor estadual calculado pelo total menos a contrapartida informados no extrato.', fonte:'https://iomat.mt.gov.br/legislacao/diario_oficial/download/1054612'},
      {icone:'🏟️', titulo:'Ginásio Joubert Isaías Romancini — piso e assentos', orgao:'SECEL / Governo de Mato Grosso', instrumento:'Convênio SECEL nº 1223/2025', valor:'R$ 658.138,44 estaduais + R$ 2.653,56 de contrapartida municipal', etapa:'Portal municipal registra recebimento do valor estadual; vigência original até 10/11/2026', previsao:'O portal municipal informa R$ 658.138,44 recebidos; confira a situação atual e eventuais aditivos', descricao:'Aquisição e instalação de piso modular esportivo e assentos para arquibancadas. O extrato estadual identifica recurso próprio da SECEL; este registro não comprova o financiamento de outras reformas do ginásio.', fonte:'https://transparencia.campoverde.mt.gov.br/Convenios/Convenios--acordos-repassados/Prefeitura-municipal-de-campo-verde-881'},
      {icone:'🚧', titulo:'Revitalização das Avenidas Brasil e Mato Grosso', orgao:'SINFRA / Governo de Mato Grosso', instrumento:'Convênio nº 0358/2026', valor:'R$ 5.000.000,00 estaduais + R$ 23.985,35 de contrapartida', etapa:'Vigência até 02/07/2027', previsao:'Pagamento: acompanhar a liberação no convênio', descricao:'Transferência estadual direta para revitalização de vias, sem indicação de deputado.', fonte:'https://transparencia.campoverde.mt.gov.br/Convenios/Convenios--acordos-repassados/6/'},
      {icone:'🏅', titulo:'Jogos Escolares e Estudantis / Jogos Abertos', orgao:'SECEL / Governo de Mato Grosso', instrumento:'Convênio nº 0846/2026', valor:'R$ 498.936,12 estaduais + R$ 10.980,00 de contrapartida', etapa:'Recebido — conferir execução e prestação de contas', previsao:'Pagamento registrado: R$ 498.936,12', descricao:'Repasse estadual direto para realização dos jogos. A aplicação e a prestação de contas continuam sendo acompanhadas.', fonte:'https://transparencia.campoverde.mt.gov.br/Convenios/Convenios--acordos-repassados/6/'},
      {icone:'⚽', titulo:'Copas Campo-Verdenses', orgao:'FUNDED / Governo de Mato Grosso', instrumento:'Convênio nº 0606/2026', valor:'R$ 345.507,67 estaduais + R$ 5.692,60 de contrapartida', etapa:'Recebido — conferir execução e prestação de contas', previsao:'Pagamento registrado: R$ 345.507,67', descricao:'Financiamento estadual direto para competições esportivas locais.', fonte:'https://transparencia.campoverde.mt.gov.br/Convenios/Convenios--acordos-repassados/6/'},
      {icone:'🎪', titulo:'Festa Nordestina', orgao:'SEDEC / FUNDES / Governo de Mato Grosso', instrumento:'Convênio nº 1463/2026', valor:'R$ 499.815,55 estaduais + R$ 55.536,00 de contrapartida', etapa:'Instrumento assinado — acompanhar pagamento', previsao:'Pagamento: ainda requer confirmação no registro oficial', descricao:'Assinatura de convênio não confirma que o dinheiro já entrou na Prefeitura.', fonte:'https://www.iomat.mt.gov.br/'},
      {icone:'🌾', titulo:'25ª Expoverde', orgao:'SEDEC / Governo de Mato Grosso', instrumento:'Convênio nº 2237/2026', valor:'R$ 1.972.719,25 estaduais + R$ 7.700,00 de contrapartida', etapa:'Prestação de contas em análise', previsao:'Pagamento: verificar registros do convênio e da execução', descricao:'Apoio estadual direto. Prestação de contas não representa novo repasse.', fonte:'https://sigcon.sis.mt.gov.br/'}
    ]
  };

  const escape = (v) => String(v).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const linha = (item) => `<details class="brf-direto-item"><summary><span>${item.icone}</span><strong>${escape(item.titulo)}</strong><small>${escape(item.etapa)}</small></summary><div class="brf-direto-info"><p><b>Quem enviou:</b> ${escape(item.orgao)}</p><p><b>Como veio:</b> ${escape(item.instrumento)}</p><p><b>Valor:</b> ${escape(item.valor)}</p><p><b>Situação:</b> ${escape(item.etapa)}</p><p><b>Pagamento / previsão:</b> ${escape(item.previsao)}</p><p>${escape(item.descricao)}</p><a href="${escape(item.fonte)}" target="_blank" rel="noopener">Abrir fonte oficial ↗</a></div></details>`;

  function montar() {
    if (document.getElementById('brf-diretos-seguros')) return;
    const painel = document.createElement('section');
    painel.id = 'brf-diretos-seguros';
    painel.innerHTML = `
      <div class="brf-direto-titulo">
        <div><p class="brf-direto-kicker">REGISTROS MANUAIS · CONFIRA AS FONTES E DATAS</p><h2>🏛️ Repasses diretos para Campo Verde</h2><p>Recursos enviados pela União ou pelo Governo de Mato Grosso, separados das emendas de deputados e senadores.</p></div>
        <div class="brf-direto-regra"><b>Como interpretar:</b> pactuado é o acordo; recebido ou pago confirma entrada; em execução mostra a aplicação; prestação de contas é etapa posterior.</div>
      </div>
      <div class="brf-direto-totais">
        <button type="button" class="brf-direto-total ativo" data-grupo="federal"><span>🇧🇷 Governo Federal direto</span><b>Ver registros</b><small>${fontes.federal.length} registros · valores em etapas distintas</small></button>
        <button type="button" class="brf-direto-total" data-grupo="estadual"><span>🏛️ Governo de MT direto</span><b>Ver registros</b><small>${fontes.estadual.length} registros · valores em etapas distintas</small></button>
      </div>
      <div id="brf-direto-lista"></div>
      <p class="brf-direto-aviso">Lista parcial, mantida manualmente e sujeita a desatualização. Abra cada registro e confirme valores, pagamentos, situação e vigência na fonte oficial.</p>
    `;
    document.body.appendChild(painel);
    const lista = painel.querySelector('#brf-direto-lista');
    const selecionar = (grupo) => {
      lista.innerHTML = fontes[grupo].map(linha).join('');
      painel.querySelectorAll('[data-grupo]').forEach(b => b.classList.toggle('ativo', b.dataset.grupo === grupo));
    };
    painel.querySelectorAll('[data-grupo]').forEach(b => b.addEventListener('click', () => selecionar(b.dataset.grupo)));
    selecionar('federal');
  }

  function iniciar() {
    window.setTimeout(montar, 700);
  }
  if (document.readyState === 'complete') iniciar();
  else window.addEventListener('load', iniciar, {once:true});
})();