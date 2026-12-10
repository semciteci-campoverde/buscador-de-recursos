(() => {
'use strict';
const root=document.createElement('section');root.id='brf-despesas-camara';root.style.cssText='max-width:1100px;margin:24px auto;padding:20px;background:#fff;border:1px solid #d8dee5;border-radius:16px';
const title=document.createElement('h2');title.textContent='🏛️ Gastos da Câmara Municipal';const p=document.createElement('p');p.textContent='Consulte os gastos diretamente no Portal da Transparência da Câmara. O BRF ainda não importa os lançamentos automaticamente: abra os relatórios para conferir despesas, credores, datas, empenhos, liquidações e pagamentos. Os dados dependem da atualização da fonte oficial.';root.append(title,p);
const links=[['Despesas por credor e detalhamento','https://www.gp.srv.br/transparencia_campoverde/servlet/despesas_por_credor_v2?2'],['Despesas por categoria e período','https://www.gp.srv.br/transparencia_campoverde/servlet/despesas_v1?2'],['Outras consultas de despesas, restos a pagar e licitações','https://www.gp.srv.br/transparencia_campoverde/servlet/home_despesas_v2?2']];
const ul=document.createElement('ul');for(const [label,url] of links){const li=document.createElement('li'),a=document.createElement('a');a.textContent=label+' ↗';a.href=url;a.target='_blank';a.rel='noopener noreferrer';li.append(a);ul.append(li)}root.append(ul);document.body.append(root);
})();
