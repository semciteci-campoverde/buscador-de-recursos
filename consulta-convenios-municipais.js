(() => {
  'use strict';
  const root = document.createElement('details');
  root.id = 'brf-consulta-municipal';
  root.className = 'brf-diretos-seguros';
  root.classList.add('brf-grupo-secao'); root.style.cssText = 'max-width:1100px;margin:24px auto;padding:20px;background:#fff;border:1px solid #d8dee5;border-radius:16px';
  const title = document.createElement('summary');
  title.textContent = '📚 Convênios publicados pela Prefeitura';
  const info = document.createElement('p');
  info.textContent = 'Consultando a base municipal...';
  const search = document.createElement('input');
  search.type = 'search';
  search.placeholder = 'Pesquise por objeto, número ou entidade';
  search.setAttribute('aria-label','Pesquisar convênios municipais');
  search.style.cssText = 'width:100%;padding:12px;border:1px solid #888;border-radius:8px';
  const count = document.createElement('p');
  const list = document.createElement('div');
  root.append(title, info, search, count, list);
  document.body.appendChild(root);
  const norm = s => String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
  fetch(location.hostname.endsWith('.github.io') ? 'https://raw.githubusercontent.com/semciteci-campoverde/buscador-de-recursos/main/dados/convenios-municipais.json?t='+Date.now() : './dados/convenios-municipais.json', {cache:'no-cache'})
    .then(r => { if (!r.ok) throw Error('Fonte indisponível'); return r.json(); })
    .then(data => {
      if (!Array.isArray(data.registros) || data.registros.length !== data.total) throw Error('Base incompleta');
      info.textContent = 'Fonte: Prefeitura de Campo Verde. Consulta: ' + new Date(data.consultado_em).toLocaleString('pt-BR',{timeZone:'America/Cuiaba'}) + '. Lista parcial de convênios; não representa todos os repasses. Confira valores, beneficiários e autoria na fonte.';
      if (!Number.isFinite(Date.parse(data.consultado_em)) || Date.now()-Date.parse(data.consultado_em)>30*60*60*1000) info.textContent += ' ⚠️ Dados possivelmente desatualizados: confirme na fonte oficial.';
      info.append(' Ano da data exibida no portal.');
 function render() {
        const q = norm(search.value);
        const rows = data.registros.filter(x => norm([x.numero,x.data,x.titulo,x.objeto,x.categoria,x.subcategoria,x.concedente,x.convenente].join(' ')).includes(q));
        count.textContent = rows.length + ' de ' + data.total + ' registros encontrados';
        list.replaceChildren();
        rows.forEach(x => {
          const details=document.createElement('details');
          details.className='brf-direto-item';
          const summary=document.createElement('summary');
          summary.textContent=[x.titulo || 'Convênio', x.numero && !norm(x.titulo).includes(norm(x.numero)) ? 'Nº '+x.numero : '', x.convenente ? 'Com: '+x.convenente : 'Parte convenente não informada', x.data ? 'Data: '+x.data : 'Data não informada', x.valor_total ? 'Valor total: '+x.valor_total : 'Valor total não informado'].filter(Boolean).join(' · ');
          const body=document.createElement('div'); body.className='brf-direto-info';
          for (const [label, value] of [['Finalidade',x.objeto || 'Não informada na base; consulte os documentos oficiais'],['Concedente',x.concedente || 'Não informado'],['Convenente',x.convenente || 'Não informado'],['Data informada',x.data || 'Não informada'],['Vigência',x.vigencia || 'Não informada'],['Valor total',x.valor_total || 'Não informado'],['Valor do concedente',x.valor_concedente],['Contrapartida',x.valor_convenente],['Valor repassado informado',x.valores_repassados],['Valor recebido informado',x.valores_recebidos]]) {
            if (!value) continue;
            const p=document.createElement('p'); const b=document.createElement('b');
            b.textContent=label+': '; p.append(b,document.createTextNode(value)); body.append(p);
          }
          [x.fonte,...(x.fontes_relacionadas || [])].forEach((fonte,i) => {
            try { const u=new URL(fonte); if(u.protocol==='https:' && u.hostname==='transparencia.campoverde.mt.gov.br') {
              const p=document.createElement('p'); const a=document.createElement('a');
              a.href=u.href; a.target='_blank'; a.rel='noopener noreferrer';
              a.textContent=i ? 'Consultar registro relacionado ↗' : 'Consultar documentos oficiais ↗';
              p.append(a); body.append(p);
            }} catch (_) {}
          });
          details.append(summary,body); window.brfAdicionarAno(list,window.brfAnoData(x.data),details,!!q);
        });
      }
      search.addEventListener('input',render); render();
    })
    .catch(() => { info.textContent='Base municipal indisponível ou incompleta. Consulte o Portal da Transparência; nenhum resultado foi interpretado como ausência de recursos.'; search.disabled=true; });
})();
