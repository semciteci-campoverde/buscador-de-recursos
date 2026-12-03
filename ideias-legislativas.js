(() => {
  'use strict';
  const ideias=[
    {cidade:'São Paulo — SP',tema:'Proteção às mulheres',titulo:'PL 177/2026 — Programa Cidade para Todas',situacao:'Em tramitação',oQue:'Institui diretrizes complementares para prevenir assédio contra mulheres em espaços públicos e prevê o selo “Espaço Público Seguro para Mulheres”.',adaptar:'Adaptar como diretrizes e articulação intersetorial; não criar órgão, cargo ou despesa sem análise técnica e jurídica.',fonte:'https://splegisconsulta.saopaulo.sp.leg.br/Pesquisa/DetailsComposicaoProcesso?ano=2026&numero=177&tipo=1'},
    {cidade:'Rio de Janeiro — RJ',tema:'Inovação e ambiente regulatório',titulo:'PLC 75-A/2025 — Sandbox regulatório',situacao:'Aprovado definitivamente pela Câmara',oQue:'Cria ambiente controlado e temporário para testar produtos, serviços e modelos inovadores, com regras e acompanhamento.',adaptar:'Referência para mobilidade, govtech, energia ou serviços digitais: prever edital, critérios, prazo, avaliação e controle público.',fonte:'https://www.camara.rio/comunicacao/noticias/3071-camara-aprova-proposta-que-facilita-testes-de-inovacao'},
    {cidade:'Curitiba — PR',tema:'Inovação, tecnologia e empreendedorismo',titulo:'Reestruturação do Fundo de Inovação / Inova VP',situacao:'Aprovado em definitivo em 2025',oQue:'Amplia ferramentas municipais de apoio à inovação, tecnologia e empreendedorismo, com novas fontes e instrumentos de investimento.',adaptar:'Estudar fonte de recursos, governança, editais, critérios públicos e prestação de contas — sem copiar texto de outra cidade.',fonte:'https://legado.curitiba.pr.leg.br/informacao/noticias/vereadores-confirmam-reestruturacao-do-fundo-de-inovacao-de-curitiba'},
    {cidade:'Belo Horizonte — MG',tema:'Mobilidade, meio ambiente e gestão',titulo:'PL 616/2025 — Reorganização administrativa',situacao:'Aprovado em 1º turno em 2026',oQue:'Exemplo de matéria sobre reorganização de áreas ligadas a mobilidade urbana, meio ambiente e relações internacionais.',adaptar:'Matéria de iniciativa do Executivo. Vereador pode provocar debate, requerer diagnóstico e fiscalizar dentro da competência legislativa.',fonte:'https://cmbhweb.cmbh.mg.gov.br/comunicação/notícias/2026/03/aprovado-em-1º-turno-projeto-que-prevê-reorganização-administrativa-da'},
    {cidade:'São Paulo — SP',tema:'Saúde da mulher',titulo:'Centros de Exames da Mulher',situacao:'Lei sancionada em 2026',oQue:'Referência voltada à prevenção e ampliação do acesso de mulheres a exames e atendimento.',adaptar:'Verificar rede SUS local, custo, capacidade física, impacto orçamentário e iniciativa adequada antes de propor.',fonte:'https://www.camara.sp.gov.br/blog/category/noticias/projetos-sancionados/'}
  ];
  const e=v=>String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const montar=()=>{
    if(document.getElementById('brf-ideias-brasil')) return true;
    const botao=document.createElement('button');
    botao.type='button'; botao.id='brf-ideias-brasil'; botao.textContent='🇧🇷 Ideias legislativas do Brasil';
    botao.onclick=()=>{
      if(document.getElementById('brf-ideias-modal')) return;
      const modal=document.createElement('div'); modal.id='brf-ideias-modal';
      modal.innerHTML='<section class="brf-ideias-caixa" role="dialog" aria-modal="true"><button class="brf-ideias-fechar" aria-label="Fechar">×</button><h2>🇧🇷 Projetos e boas práticas legislativas do Brasil</h2><p>Referências de câmaras municipais para estudo e adaptação responsável em Campo Verde. Abra cada card para ver o que a cidade fez, os cuidados jurídicos e a fonte.</p><div class="brf-ideias-lista">'+ideias.map(x=>'<details><summary><span>'+e(x.cidade)+' · '+e(x.tema)+'</span><b>'+e(x.titulo)+'</b><small>'+e(x.situacao)+'</small></summary><div><p><strong>O que a cidade fez:</strong> '+e(x.oQue)+'</p><p><strong>Como avaliar para Campo Verde:</strong> '+e(x.adaptar)+'</p><a target="_blank" rel="noopener" href="'+e(x.fonte)+'">Abrir fonte oficial ↗</a></div></details>').join('')+'</div><p class="brf-ideias-aviso">Regra de segurança: referência de outra cidade não é modelo pronto. Verifique competência, iniciativa, impacto orçamentário, legislação local e parecer jurídico.</p></section>';
      document.body.appendChild(modal);
      modal.querySelector('.brf-ideias-fechar').onclick=()=>modal.remove();
      modal.onclick=ev=>{if(ev.target===modal)modal.remove()};
    };
    document.body.appendChild(botao);
    return true;
  };
  window.addEventListener('load',()=>setTimeout(montar,900),{once:true});
})();