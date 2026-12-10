(() => {
  'use strict';
  const sec=document.createElement('details');
  sec.id='brf-transferencias-especiais';
  sec.classList.add('brf-grupo-secao');sec.style.cssText='max-width:1100px;margin:24px auto;padding:20px;background:#fff;border:1px solid #d8dee5;border-radius:16px';
  const title=document.createElement('summary'); title.textContent='🇧🇷 Transferências especiais (emendas Pix)';
  const info=document.createElement('p'); info.textContent='Consultando dados do Transferegov...';
  const search=document.createElement('input'); search.type='search'; search.placeholder='Pesquisar por parlamentar, emenda ou objeto'; search.setAttribute('aria-label','Pesquisar transferências especiais'); search.style.cssText='width:100%;padding:12px;border:1px solid #888;border-radius:8px';
  const count=document.createElement('p'), list=document.createElement('div');
  sec.append(title,info,search,count,list); document.body.appendChild(sec);
  const norm=x=>String(x??'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
  const fmt=x=>typeof x==='number'?x.toLocaleString('pt-BR',{style:'currency',currency:'BRL'}):'Não informado';
  const line=(box,label,value)=>{if(value===null||value===undefined||value==='')return;const p=document.createElement('p'),b=document.createElement('b');b.textContent=label+': ';p.append(b,document.createTextNode(String(value)));box.append(p)};
  fetch(location.hostname.endsWith('.github.io') ? 'https://raw.githubusercontent.com/semciteci-campoverde/buscador-de-recursos/main/dados/transferencias-especiais.json?t='+Date.now() : './dados/transferencias-especiais.json',{cache:'no-cache'})
    .then(r=>{if(!r.ok)throw Error('Falha');return r.json()})
    .then(data=>{
      if(!Array.isArray(data.planos)||data.planos.length!==data.total_planos)throw Error('Dados incompletos');
      const groups=new Map();
      for(const p of data.planos){
        const key=p.numero_emenda_parlamentar_plano_acao?String(p.numero_emenda_parlamentar_plano_acao):'plano-'+p.id_plano_acao;
        if(!groups.has(key))groups.set(key,[]);
        groups.get(key).push(p);
      }
      info.textContent='Fonte: Transferegov · consulta em '+new Date(data.consultado_em).toLocaleString('pt-BR',{timeZone:'America/Cuiaba'})+'. Abrange somente planos especiais destinados ao CNPJ da Prefeitura. Valores registrados em planos não comprovam pagamento. Uma emenda pode ter mais de um plano; não some os planos automaticamente.';
      if (!Number.isFinite(Date.parse(data.consultado_em)) || Date.now()-Date.parse(data.consultado_em)>30*60*60*1000) info.textContent += ' ⚠️ Dados possivelmente desatualizados: confirme na fonte oficial.';
      const source=document.createElement('a');source.href='https://api-publica.transferegov.gestao.gov.br/especiais/docs';source.target='_blank';source.rel='noopener noreferrer';source.textContent='Consultar API oficial ↗';sec.insertBefore(source,search);
      info.append(' Agrupado por ano da emenda.');
 function render(){
        const q=norm(search.value);list.replaceChildren();let shown=0;
        for(const [key,items] of groups){
          if(!items.some(x=>norm([key,x.nome_parlamentar_emenda_plano_acao,x.detalhamento_objeto,x.codigo_descricao_areas_politicas_publicas_plano_acao,x.situacao_plano_acao].join(' ')).includes(q)))continue;
          shown++;const wrap=document.createElement('details');wrap.className='brf-direto-item';
          const head=document.createElement('summary');head.textContent='Emenda '+key+' · '+(items[0].nome_parlamentar_emenda_plano_acao||'Autor não informado')+' · '+items.length+' plano(s)';
          const body=document.createElement('div');body.className='brf-direto-info';
          for(const p of items){
            const panel=document.createElement('div');panel.style.cssText='border-top:1px solid #ddd;padding:12px 0';
            line(panel,'Plano',p.codigo_plano_acao);line(panel,'Ano',p.ano_plano_acao);line(panel,'Situação',p.situacao_plano_acao);line(panel,'Motivo informado',p.motivo_impedimento_plano_acao);line(panel,'Valor previsto para custeio',fmt(p.valor_custeio_plano_acao));line(panel,'Valor previsto para investimento',fmt(p.valor_investimento_plano_acao));line(panel,'Área',p.codigo_descricao_areas_politicas_publicas_plano_acao);line(panel,'Objeto',p.detalhamento_objeto||p.nome_objeto||'Não informado na fonte');
            const a=document.createElement('a');a.href='https://api-publica.transferegov.gestao.gov.br/especiais/planos-acao-especiais?id_plano_acao='+encodeURIComponent(p.id_plano_acao);a.target='_blank';a.rel='noopener noreferrer';a.textContent='Abrir plano na fonte oficial ↗';panel.append(a);body.append(panel);
          }
          wrap.append(head,body);window.brfAdicionarAno(list,items[0].ano_emenda_parlamentar_plano_acao,wrap,!!q);
        }
        count.textContent=shown+' emenda(s) encontrada(s) em '+data.total_planos+' planos oficiais';
      }
      search.addEventListener('input',render);render();
    }).catch(()=>{info.textContent='Dados federais indisponíveis ou incompletos. Consulte diretamente o Transferegov; isso não significa ausência de repasses.';search.disabled=true});
})();
