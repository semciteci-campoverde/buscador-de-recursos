(() => {
  'use strict';
  const parceiros = {
    'clenio-joaquim': [['Dr. Gediel',161],['Rosangela Contadora',160],['Prof. Fabio Alves',38]],
    'dr-gediel': [['Rosangela Contadora',184],['Clênio Joaquim',161],['Prof. Fabio Alves',55]],
    'fabiano-teruel': [['Rosangela Contadora',33],['Clênio Joaquim',29],['Dr. Gediel',27]],
    'janaina-nordestina': [['Silvio Eventos',34],['Miguel De Paula',27],['Zézinho da Farmacia',24]],
    'joao-fique-frio': [['Rosangela Contadora',28],['Dr. Gediel',25],['Fabiano Teruel',25]],
    'miguel-de-paula': [['Silvio Eventos',37],['Zézinho da Farmacia',35],['Dr. Gediel',31]],
    'paulinho-da-fartura': [['Clênio Joaquim',29],['Miguel De Paula',21],['Dr. Gediel',20]],
    'professora-socorro': [['Rosangela Contadora',27],['Silvio Eventos',26],['Dr. Gediel',25]],
    'prof-fabio-alves': [['Dr. Gediel',55],['Rosangela Contadora',54],['Clênio Joaquim',38]],
    'rosangela-contadora': [['Dr. Gediel',184],['Clênio Joaquim',160],['Prof. Fabio Alves',54]],
    'silvio-eventos': [['Zézinho da Farmacia',38],['Miguel De Paula',37],['Janaina Nordestina',34]],
    'ze-barbeiro': [['Clênio Joaquim',22],['Dr. Gediel',22],['Silvio Eventos',21]],
    'zezinho-da-farmacia': [['Silvio Eventos',38],['Dr. Gediel',37],['Miguel De Paula',35]]
  };
  const normalizar = valor => String(valor || '').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/(^-|-$)/g,'');
  const procurarTitulo = texto => Array.from(document.querySelectorAll('#root *')).find(el => el.children.length === 0 && el.textContent.trim().includes(texto));
  const ocultarSecao = texto => {
    const titulo = procurarTitulo(texto);
    if (!titulo || titulo.dataset.brfOculto) return titulo;
    titulo.dataset.brfOculto = '1';
    titulo.style.display = 'none';
    const proximo = titulo.nextElementSibling;
    if (proximo) {
      proximo.dataset.brfOculto = '1';
      proximo.style.display = 'none';
    }
    return titulo;
  };
  const nomeSelecionado = () => {
    const m = document.getElementById('root').innerText.match(/Olá,\s*([^!]+)!/);
    return m ? m[1].trim() : '';
  };
  const montar = () => {
    try {
      const tituloPrioridades = ocultarSecao('Minhas 3 prioridades agora');
      ocultarSecao('Emendas que ajudou a trazer');
      if (!tituloPrioridades || document.getElementById('brf-parceiros-atuacao')) return;
      const nome = nomeSelecionado();
      const lista = parceiros[normalizar(nome)];
      if (!lista) return;
      const painel = document.createElement('section');
      painel.id = 'brf-parceiros-atuacao';
      painel.innerHTML = '<h2>🤝 Parceiros de atuação legislativa</h2><p>Os três vereadores que mais aparecem com <b>'+nome.replace(/[&<>]/g,'')+'</b> nas mesmas matérias oficiais. Não é ranking geral.</p><div class="brf-parceiros-grid">'+lista.map((p,i)=>'<article><span>#'+(i+1)+' · colaboração</span><strong>'+p[0]+'</strong><small>'+p[1]+' matéria(s) em conjunto</small></article>').join('')+'</div><small class="brf-parceiros-nota">Base: proposições do SAPL de 2025–2026. Colaboração = autoria ou coautoria registrada na mesma matéria.</small>';
      const referencia = tituloPrioridades.parentElement;
      referencia.insertBefore(painel, tituloPrioridades);
    } catch (erro) { console.warn('Painel de parceiros não pôde ser montado.', erro); }
  };
  window.addEventListener('load', () => {
    let tentativas = 0;
    const timer = window.setInterval(() => {
      montar();
      if (document.getElementById('brf-parceiros-atuacao') || ++tentativas >= 12) window.clearInterval(timer);
    }, 500);
  }, {once:true});
})();