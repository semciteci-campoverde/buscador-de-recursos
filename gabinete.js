(()=>{
  const PERFIS=[['Clênio Joaquim','Zona rural e estradas'],['Dr. Gediel','Saúde'],['Fabiano Teruel','Estrutura da cidade'],['Janaina Nordestina','Saúde'],['João Fique Frio','Estrutura da cidade'],['Miguel De Paula','Estrutura da cidade'],['Paulinho da Fartura','Zona rural e estradas'],['Professora Socorro','Estrutura da cidade'],['Prof. Fabio Alves','Saúde'],['Rosangela Contadora','Saúde'],['Silvio Eventos','Estrutura da cidade'],['Zé Barbeiro','Estrutura da cidade'],['Zézinho da Farmácia','Estrutura da cidade']];
  const TIPOS={
    federal:{nome:'Federal',destino:'ministério, órgão federal ou emenda parlamentar',docs:[['projeto','Projeto ou plano de trabalho','Objetivo, etapas, metas e resultado esperado.'],['ficha','Ficha técnica da Prefeitura','Objeto, local, público atendido e secretaria responsável.'],['orcamento','Orçamento ou valor estimado','Planilha/orçamentos conforme a regra da oportunidade.'],['edital','Regras da oportunidade','Leia edital, portaria ou orientação do órgão antes de protocolar.'],['regularidade','Regularidade do Município','Certidões e cadastros solicitados pelo órgão ou plataforma.']]},
    estadual:{nome:'Estadual',destino:'secretaria estadual, autarquia ou emenda estadual',docs:[['projeto','Projeto ou plano de trabalho','O problema, solução, metas, prazo e responsável.'],['ficha','Ficha técnica da Prefeitura','Objeto, local, público e área responsável.'],['orcamento','Valor estimado','Orçamento/planilha do serviço, obra ou equipamento.'],['regra','Edital ou programa estadual','Confira prazo, contrapartida e documentos específicos.'],['regularidade','Documentos institucionais exigidos','Peça à Prefeitura somente os que o edital solicitar.']]},
    municipal:{nome:'Municipal',destino:'Prefeitura, secretaria municipal ou previsão orçamentária',docs:[['demanda','Demanda formalizada','Descrição do problema, bairro/comunidade e quem será atendido.'],['justificativa','Justificativa de interesse público','Por que a ação é necessária e qual resultado espera.'],['ficha','Ficha técnica da secretaria','Solução proposta, local, custo estimado e prazo.'],['orcamento','Estimativa de custo','Valor e fonte de referência da secretaria responsável.'],['orcamentoPublico','Previsão orçamentária','Verificar possibilidade em PPA, LDO, LOA ou programação da pasta.']]}
  };
  const CHAVE='cv-roteiro-vereador-v3';
  const ler=()=>{try{return JSON.parse(localStorage.getItem(CHAVE)||'{}')}catch{return{}}};
  const gravar=d=>localStorage.setItem(CHAVE,JSON.stringify(d));
  const iniciar=()=>{
    const raiz=document.querySelector('#root'); if(!raiz||!raiz.firstElementChild)return setTimeout(iniciar,300);
    if(document.querySelector('#roteiro-vereador'))return;
    const el=document.createElement('section');el.id='roteiro-vereador';
    el.innerHTML=`<style>
      #roteiro-vereador{font-family:Nunito,Arial,sans-serif;margin:28px 16px;padding:24px;border-radius:20px;background:#fff;border:1px solid #d5e6db;box-shadow:0 8px 28px #16522a14;color:#173025}#roteiro-vereador *{box-sizing:border-box}.rv-top{display:flex;gap:18px;align-items:flex-start;flex-wrap:wrap}.rv-label{display:inline-block;padding:5px 10px;border-radius:99px;background:#e9f6ee;color:#17633f;font-size:12px;font-weight:900;letter-spacing:.04em}.rv-top h2{margin:7px 0 4px;font-size:26px}.rv-top p{margin:0;color:#52675a;line-height:1.5;max-width:780px}.rv-progress{display:flex;flex-wrap:wrap;gap:7px;margin:20px 0 16px}.rv-progress span{padding:6px 10px;border-radius:99px;background:#f0f5f1;color:#52675a;font-size:12px;font-weight:800}.rv-progress span:first-child{background:#176f47;color:#fff}.rv-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:14px}.rv-card{border:1px solid #d8e8de;border-radius:15px;padding:17px;background:#fbfefc}.rv-num{display:inline-flex;width:28px;height:28px;align-items:center;justify-content:center;border-radius:50%;background:#176f47;color:#fff;font-weight:900;margin-right:7px}.rv-card h3{display:inline;font-size:17px}.rv-card p,.rv-card small{color:#51675a;line-height:1.45}.rv-card select,.rv-card input{width:100%;margin:10px 0 4px;padding:11px;border:1px solid #b9d0c1;border-radius:9px;background:#fff;font:inherit;color:#173025}.rv-check{display:flex;gap:9px;padding:9px 0;border-bottom:1px solid #e4eee7;font-size:14px;line-height:1.35}.rv-check:last-child{border-bottom:0}.rv-check input{width:auto;margin:2px 0}.rv-check b{display:block}.rv-btn{border:0;border-radius:9px;padding:10px 12px;background:#176f47;color:#fff;font-weight:900;cursor:pointer;font:inherit;margin:8px 5px 0 0}.rv-btn.light{background:#e7f4eb;color:#145d3a}.rv-modelo{margin-top:10px;padding:11px;border-radius:9px;background:#f1f8f3;color:#355643;font-size:13px;line-height:1.45;white-space:pre-line}.rv-summary{margin-top:16px;padding:16px;border-radius:14px;background:#f1f8f3;border-left:5px solid #e67c1e}.rv-summary h3{margin:0 0 5px}.rv-summary p{margin:4px 0;color:#405b4a;line-height:1.45}.rv-demand{font-size:13px;padding:8px 0;border-bottom:1px solid #e4eee7}.rv-demand:last-child{border:0}.rv-note{margin-top:14px;padding:12px;border-radius:10px;background:#fff7ed;color:#704018;font-size:13px;line-height:1.45}@media(max-width:600px){#roteiro-vereador{margin:18px 8px;padding:16px}.rv-top h2{font-size:22px}}
    </style>
    <div class='rv-top'><div><span class='rv-label'>ROTEIRO DO VEREADOR</span><h2>📌 Da oportunidade ao pedido completo</h2><p>Primeiro escolha de onde virá o recurso. Depois peça os documentos certos à Prefeitura, use o modelo adequado e registre o acompanhamento.</p></div></div>
    <div class='rv-progress'><span>1. Definir recurso</span><span>2. Separar documentos</span><span>3. Usar modelo</span><span>4. Acompanhar</span></div>
    <div class='rv-grid'>
      <article class='rv-card'><span class='rv-num'>1</span><h3>Defina a oportunidade</h3><p>Escolha o vereador e a origem do dinheiro. Isso muda a documentação e o modelo de ofício.</p><select id='rv-perfil'></select><select id='rv-tipo'><option value='federal'>Recurso federal</option><option value='estadual'>Recurso estadual</option><option value='municipal'>Recurso municipal</option></select><p id='rv-foco'></p></article>
      <article class='rv-card'><span class='rv-num'>2</span><h3>Documentos a pedir</h3><p id='rv-doc-intro'>Peça estes itens à Prefeitura antes de encaminhar o pedido.</p><div id='rv-docs'></div></article>
      <article class='rv-card'><span class='rv-num'>3</span><h3>Modelos prontos</h3><p>Preencha os campos entre colchetes e revise antes de assinar ou enviar.</p><button class='rv-btn' id='rv-modelo-pref'>Modelo para Prefeitura</button><button class='rv-btn light' id='rv-modelo-orgao'>Modelo para órgão</button><div id='rv-modelo' class='rv-modelo'>Escolha um modelo acima.</div><button class='rv-btn light' id='rv-copiar-modelo'>Copiar modelo</button></article>
      <article class='rv-card'><span class='rv-num'>4</span><h3>Registre e acompanhe</h3><p>Controle a demanda para não perder prazo, protocolo ou retorno.</p><input id='rv-demanda' placeholder='Ex.: Reforma da UBS...' maxlength='120'><input id='rv-local' placeholder='Bairro ou comunidade' maxlength='80'><button class='rv-btn' id='rv-adicionar'>Salvar demanda</button><div id='rv-demandas'></div></article>
    </div>
    <div class='rv-summary'><h3>📲 Resumo de encaminhamento</h3><p id='rv-resumo'></p><button class='rv-btn' id='rv-copiar'>Copiar resumo</button><button class='rv-btn light' id='rv-zap'>Abrir no WhatsApp</button></div>
    <div class='rv-note'><b>Importante:</b> esta lista é um roteiro inicial. Cada edital, programa ou emenda pode exigir documentos adicionais. Antes do protocolo, confirme as regras e os prazos no órgão responsável.</div>`;
    raiz.append(el);
    const perfil=el.querySelector('#rv-perfil'),tipo=el.querySelector('#rv-tipo'),estado=ler();
    perfil.innerHTML=PERFIS.map(([nome])=>`<option ${nome===(estado.perfil||PERFIS[0][0])?'selected':''}>${nome}</option>`).join('');tipo.value=estado.tipo||'federal';
    const atual=()=>PERFIS.find(p=>p[0]===perfil.value)||PERFIS[0];
    const chave=k=>`c-${atual()[0]}-${tipo.value}-${k}`;
    const modelo=(qual)=>{const t=TIPOS[tipo.value],assunto=el.querySelector('#rv-demanda').value.trim()||'[descrever objeto do pedido]',local=el.querySelector('#rv-local').value.trim()||'[bairro/comunidade]';if(qual==='pref')return `ASSUNTO: Solicitação de ficha técnica – ${assunto}

À Secretaria Municipal de [nome da secretaria],

Solicito, para instrução de busca de recurso ${t.nome.toLowerCase()}, ficha técnica referente a ${assunto}, em ${local}, contendo: objeto, justificativa, público beneficiado, local, valor estimado, prazo e responsável técnico.

Atenciosamente,
[Vereador(a)]`;return `ASSUNTO: Solicitação de apoio/recurso – ${assunto}

À/ao [destinatário – ${t.destino}],

Solicito apoio para ${assunto}, no(a) ${local}. A iniciativa atenderá [público beneficiado] e está acompanhada de ficha técnica, justificativa e estimativa de custo.

Solicito orientação sobre o procedimento, documentos complementares e prazo de protocolo.

Atenciosamente,
[Vereador(a)] – Câmara Municipal de Campo Verde/MT`;};
    const caixa=(id,titulo,desc,marcado)=>`<label class='rv-check'><input type='checkbox' data-check='${id}' ${marcado?'checked':''}><span><b>${titulo}</b><small>${desc}</small></span></label>`;
    function render(){
      const [nome,foco]=atual(),d=ler(),t=TIPOS[tipo.value];d.perfil=nome;d.tipo=tipo.value;gravar(d);
      el.querySelector('#rv-foco').innerHTML=`<b>Foco sugerido:</b> ${foco}. Transforme a pauta em objeto, local e público definido.`;
      el.querySelector('#rv-doc-intro').textContent=`Para recurso ${t.nome.toLowerCase()}, solicite/organize estes itens:`;
      const feito=k=>!!d[chave(k)];
      el.querySelector('#rv-docs').innerHTML=t.docs.map(x=>caixa(x[0],x[1],x[2],feito(x[0]))).join('');
      el.querySelectorAll('[data-check]').forEach(i=>i.onchange=()=>{const n=ler();n[chave(i.dataset.check)]=i.checked;gravar(n);render()});
      const itens=(d.demandas||[]).filter(x=>x.nome===nome&&x.tipo===tipo.value);
      el.querySelector('#rv-demandas').innerHTML=itens.length?itens.map(x=>`<div class='rv-demand'><b>${x.titulo}</b><br><small>📍 ${x.local||'Local a definir'} · ${t.nome}</small></div>`).join(''):'<small>Nenhuma demanda registrada neste tipo de recurso.</small>';
      const faltam=t.docs.filter(x=>!feito(x[0])).length;
      el.querySelector('#rv-resumo').textContent=`Vereador(a): ${nome}. Caminho escolhido: recurso ${t.nome.toLowerCase()}. Faltam ${faltam} documento(s)/informação(ões) deste roteiro. Próximo passo: ${faltam?'solicitar o primeiro item pendente à Prefeitura':'revisar o modelo, confirmar a regra da oportunidade e protocolar'}.`;
    }
    perfil.onchange=render;tipo.onchange=render;
    el.querySelector('#rv-modelo-pref').onclick=()=>el.querySelector('#rv-modelo').textContent=modelo('pref');
    el.querySelector('#rv-modelo-orgao').onclick=()=>el.querySelector('#rv-modelo').textContent=modelo('orgao');
    el.querySelector('#rv-copiar-modelo').onclick=()=>navigator.clipboard.writeText(el.querySelector('#rv-modelo').textContent).then(()=>alert('Modelo copiado. Revise e personalize antes de enviar.'));
    el.querySelector('#rv-adicionar').onclick=()=>{const titulo=el.querySelector('#rv-demanda').value.trim(),local=el.querySelector('#rv-local').value.trim();if(!titulo)return alert('Digite a demanda antes de salvar.');const d=ler();d.demandas=d.demandas||[];d.demandas.push({nome:atual()[0],tipo:tipo.value,titulo,local});gravar(d);el.querySelector('#rv-demanda').value='';el.querySelector('#rv-local').value='';render()};
    el.querySelector('#rv-copiar').onclick=()=>navigator.clipboard.writeText(el.querySelector('#rv-resumo').textContent).then(()=>alert('Resumo copiado para revisão.'));
    el.querySelector('#rv-zap').onclick=()=>open('https://wa.me/?text='+encodeURIComponent(el.querySelector('#rv-resumo').textContent),'_blank');render();
  };iniciar();
})();

(()=>{
  const estilo=document.createElement('style');
  estilo.textContent=`
    .cv-card-forte{border:2px solid #2f7b57!important;box-shadow:0 5px 15px rgba(23,92,61,.14)!important;transition:transform .18s ease,box-shadow .18s ease,filter .18s ease;will-change:transform}
    .cv-card-forte:hover{transform:translateY(-3px);box-shadow:0 10px 22px rgba(23,92,61,.22)!important;filter:saturate(1.04)}
    .cv-card-forte:active{transform:scale(.985)}
    .cv-stat-card{border:2px solid rgba(255,255,255,.78)!important;box-shadow:0 3px 10px rgba(18,40,115,.22);transition:transform .18s ease,background .18s ease,box-shadow .18s ease;cursor:pointer}
    .cv-stat-card:hover{transform:translateY(-2px) scale(1.025);background:rgba(255,255,255,.3)!important;box-shadow:0 8px 18px rgba(18,40,115,.3)}
    .cv-stat-card:active{transform:scale(.96)}
    @keyframes cv-cartao-pulso{0%{transform:scale(1)}45%{transform:scale(1.025)}100%{transform:scale(1)}}
    .cv-cartao-pulso{animation:cv-cartao-pulso .34s ease}
  `;
  document.head.append(estilo);
  const marcar=()=>{
    document.querySelectorAll('#root div').forEach(el=>{const s=el.getAttribute('style')||'';if(s.includes('border-top')||s.includes('border-left')||s.includes('border: 2px solid'))el.classList.add('cv-card-forte')});
    document.querySelectorAll('#root > div > div:first-child > div:last-child > span').forEach(el=>{el.classList.add('cv-stat-card');el.title='Indicador do painel'});
  };
  marcar();
  const raiz=document.querySelector('#root');if(raiz)new MutationObserver(marcar).observe(raiz,{childList:true,subtree:true});
  document.addEventListener('click',ev=>{const card=ev.target.closest('.cv-card-forte,.cv-stat-card');if(!card)return;card.classList.remove('cv-cartao-pulso');void card.offsetWidth;card.classList.add('cv-cartao-pulso')});
})();


(()=>{
  const esclarecer=()=>{
    document.querySelectorAll('.cv-card-forte').forEach(card=>{
      if(!card.textContent.includes('Toque para ver mais'))return;
      const resumo=[...card.querySelectorAll('div')].find(el=>el.children.length===0&&/^\d+ emenda\(s\) · R\$/.test(el.textContent.trim()));
      if(!resumo||resumo.dataset.cvResumo)return;
      const valores=[...card.querySelectorAll('div')].filter(el=>el.children.length===0&&/^R\$/.test(el.textContent.trim()));
      const total=valores.length?valores[0].textContent.trim():'valor a conferir';
      const pago=(resumo.textContent.match(/·\s*(R\$[^·]+?)\s*pagos/)||[])[1]||'R$ 0,00';
      resumo.dataset.cvResumo='1';
      resumo.textContent=`📍 Total destinado a Campo Verde: ${total} · Já pago: ${pago}. Toque para abrir cada emenda, situação e registro oficial.`;
      resumo.style.fontWeight='700';
      resumo.style.lineHeight='1.45';
      resumo.title='Toque neste card para abrir os detalhes das emendas.';
    });
  };
  esclarecer();
  const raiz=document.querySelector('#root');if(raiz)new MutationObserver(esclarecer).observe(raiz,{childList:true,subtree:true});
})();


/* Expansão dos quatro indicadores do topo */
(()=>{
  const dados=[
    {chave:'13 vereadores',titulo:'👥 Composição da Câmara',texto:'Campo Verde conta com 13 vereadores no mandato atual. Toque nos cards dos vereadores abaixo para abrir as pautas, contatos oficiais, passo a passo e modelos de ofício.'},
    {chave:'1095 proposições',titulo:'📜 Proposições no SAPL',texto:'São 1.095 proposições registradas no SAPL no período 2025–2026. Este número reúne indicações, requerimentos, moções, projetos e demais iniciativas legislativas consultadas no sistema oficial.'},
    {chave:'R$ 14,1 mi aceitos',titulo:'⚡ Emendas Pix aceitas',texto:'R$ 14,1 milhões em transferências especiais (Emendas Pix) tiveram aceite registrado. O aceite é uma etapa; acompanhe plano de ação, pagamento e execução para confirmar a entrega do recurso.'},
    {chave:'R$ 11,9 mi pendentes',titulo:'💤 Emendas Pix pendentes',texto:'R$ 11,9 milhões ainda estavam pendentes nas Emendas Pix de 2021–2025. O painel destaca este dado para orientar cobrança de andamento, conferência de plano de ação e regularização junto ao órgão responsável.'}
  ];
  const ativar=()=>{
    dados.forEach(info=>{
      const card=[...document.querySelectorAll('div')].find(el=>el.textContent.trim().startsWith(info.chave)&&el.textContent.trim().length<90&&!el.dataset.cvExpandido);
      if(!card)return;
      card.dataset.cvExpandido='1'; card.tabIndex=0; card.setAttribute('role','button'); card.setAttribute('aria-expanded','false');
      card.style.cssText+=';cursor:pointer;transition:transform .18s ease,box-shadow .18s ease;border:2px solid rgba(255,255,255,.75);box-shadow:0 4px 12px rgba(0,0,0,.12);';
      const abrir=()=>{
        let detalhe=card.nextElementSibling;
        if(detalhe&&detalhe.dataset&&detalhe.dataset.cvDetalhe===info.chave){const aberto=detalhe.hidden;detalhe.hidden=!aberto;card.setAttribute('aria-expanded',String(aberto));return;}
        detalhe=document.createElement('div'); detalhe.dataset.cvDetalhe=info.chave; detalhe.style.cssText='width:100%;margin:8px 0 12px;padding:14px 16px;border-radius:12px;background:#fff;color:#173025;border:2px solid #4d8dff;box-shadow:0 8px 18px rgba(0,0,0,.12);font:700 14px/1.45 Nunito,Arial,sans-serif;';
        detalhe.innerHTML='<strong style="display:block;font-size:16px;margin-bottom:4px">'+info.titulo+'</strong><span style="font-weight:600">'+info.texto+'</span>';
        card.insertAdjacentElement('afterend',detalhe); card.setAttribute('aria-expanded','true');
      };
      card.addEventListener('click',abrir); card.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();abrir();}});
    });
  };
  setTimeout(ativar,900); setTimeout(ativar,2200);
})();


/* Marca visual BRF e autoria */
(()=>{
  const instalarMarca=()=>{
    if(document.querySelector('#marca-brf'))return;
    const marca=document.createElement('div'); marca.id='marca-brf';
    marca.innerHTML='<span class="brf-sigla">BRF</span><span class="brf-texto"><b>Buscador de Recursos</b><small>para Vereadores</small></span>';
    marca.style.cssText='position:absolute;top:25px;right:28px;z-index:20;display:flex;align-items:center;gap:9px;padding:7px 12px;border:2px solid rgba(255,255,255,.82);border-radius:15px;background:rgba(14,43,132,.22);color:#fff;font-family:Nunito,Arial,sans-serif;box-shadow:0 5px 14px rgba(0,0,0,.16);';
    const estilo=document.createElement('style');estilo.textContent='#marca-brf .brf-sigla{display:grid;place-items:center;width:40px;height:40px;border-radius:11px;background:#fff;color:#325cff;font-weight:1000;font-size:16px;letter-spacing:-1px}#marca-brf .brf-texto{display:grid;line-height:1.05;font-size:12px}#marca-brf small{font-size:10px;opacity:.92;margin-top:3px}@media(max-width:740px){#marca-brf{position:relative!important;top:auto!important;right:auto!important;margin:8px 16px 0 auto;width:max-content}.brf-texto{display:none!important}}';
    document.head.append(estilo); document.body.append(marca);
    const autoria=[...document.querySelectorAll('*')].find(el=>el.children.length===0&&el.textContent.includes('Desenvolvido por Rigoberto Ximenes Lopes'));
    if(autoria)autoria.textContent='© BRF — Desenvolvido por Rigoberto Ximenes Lopes';
  };
  setTimeout(instalarMarca,700);setTimeout(instalarMarca,2000);
})();


/* Correção: indicadores possuem ícone antes do texto */
(()=>{
 const itens=[
 ['13 vereadores','👥 Composição da Câmara','Campo Verde conta com 13 vereadores no mandato atual.'],
 ['1095 proposições','📜 Proposições no SAPL','São 1.095 proposições no SAPL entre 2025 e 2026.'],
 ['R$ 14,1 mi aceitos','⚡ Emendas Pix aceitas','R$ 14,1 milhões tiveram aceite registrado; acompanhe pagamento e execução.'],
 ['R$ 11,9 mi pendentes','💤 Emendas Pix pendentes','R$ 11,9 milhões ainda exigem acompanhamento, plano de ação ou regularização.']
 ];
 const ligar=()=>itens.forEach(([chave,titulo,texto])=>{
  const alvo=[...document.querySelectorAll('span,div')].find(el=>el.textContent.trim().includes(chave)&&el.textContent.trim().length<100&&!el.dataset.brfDetalhe);
  if(!alvo)return;
  alvo.dataset.brfDetalhe='1';alvo.style.cursor='pointer';alvo.tabIndex=0;alvo.setAttribute('role','button');
  const mostrar=()=>{let d=alvo.nextElementSibling;if(d&&d.dataset&&d.dataset.brfInfo===chave){d.hidden=!d.hidden;return;}d=document.createElement('div');d.dataset.brfInfo=chave;d.style.cssText='margin:8px 0 12px;padding:14px 16px;border:2px solid #4d8dff;border-radius:12px;background:#fff;color:#173025;font:700 14px/1.45 Nunito,Arial,sans-serif;box-shadow:0 8px 18px rgba(0,0,0,.12)';d.innerHTML='<strong style="display:block;font-size:16px">'+titulo+'</strong><span style="font-weight:600">'+texto+'</span>';alvo.insertAdjacentElement('afterend',d);};
  alvo.addEventListener('click',mostrar);alvo.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();mostrar();}});
 });
 setTimeout(ligar,1000);setTimeout(ligar,2600);
})();


/* Abertura garantida dos indicadores do topo */
(()=>{
 const itens=[
  ['13 vereadores','👥 Composição da Câmara','Campo Verde conta com 13 vereadores no mandato atual. Abra os cards dos vereadores para consultar pautas, contatos, passo a passo e modelos de ofício.'],
  ['1095 proposições','📜 Proposições no SAPL','São 1.095 proposições no SAPL entre 2025 e 2026, incluindo indicações, requerimentos, moções, projetos e demais iniciativas legislativas.'],
  ['R$ 14,1 mi aceitos','⚡ Emendas Pix aceitas','R$ 14,1 milhões tiveram aceite registrado. Ainda é preciso acompanhar plano de ação, pagamento e execução.'],
  ['R$ 11,9 mi pendentes','💤 Emendas Pix pendentes','R$ 11,9 milhões exigem acompanhamento, conferência do plano de ação ou regularização junto ao órgão responsável.']
 ];
 const abrir=info=>{
  let caixa=document.querySelector('#brf-indicador-detalhe');
  if(!caixa){caixa=document.createElement('section');caixa.id='brf-indicador-detalhe';caixa.style.cssText='position:fixed;z-index:99999;left:16px;right:16px;top:86px;max-width:700px;margin:auto;padding:20px;border:3px solid #4d8dff;border-radius:16px;background:#fff;color:#173025;box-shadow:0 18px 45px rgba(0,0,0,.28);font:700 15px/1.45 Nunito,Arial,sans-serif';document.body.append(caixa)}
  caixa.innerHTML='<button aria-label=Fechar style=\'float:right;border:0;border-radius:9px;background:#e7f0ff;color:#174b9e;font-size:20px;font-weight:900;cursor:pointer;padding:2px 10px\'>×</button><h3 style=\'margin:0 32px 7px 0;font-size:20px\'>'+info[1]+'</h3><p style=\'margin:0;font-weight:600\'>'+info[2]+'</p>';
  caixa.querySelector('button').onclick=()=>caixa.remove();
 };
 document.addEventListener('click',ev=>{
  const caminho=ev.composedPath?ev.composedPath():[ev.target];
  const el=caminho.find(no=>no&&no.nodeType===1&&no.textContent&&no.textContent.trim().length<120&&itens.some(x=>no.textContent.includes(x[0])));
  const info=itens.find(x=>el&&el.textContent.includes(x[0]));
  if(info)abrir(info);
 },true);
})();


/* Identidade visual BRF em destaque */
(()=>{
 const instalar=()=>{
  const raiz=document.querySelector('#root');if(!raiz||document.querySelector('#brf-logo-principal'))return;
  const marca=document.createElement('section');marca.id='brf-logo-principal';
  marca.innerHTML='<div class=\'brf-selo\'>BR<span>F</span></div><div class=\'brf-nome\'><strong>Buscador de Recursos</strong><span>para Vereadores</span><small>Desenvolvido por Rigoberto Ximenes Lopes</small></div>';
  marca.style.cssText='display:flex;align-items:center;gap:14px;margin:14px 16px 0;padding:12px 18px;border-radius:18px;background:linear-gradient(110deg,#092c98,#5222cf,#8b24d8);color:#fff;border:2px solid #bfa9ff;box-shadow:0 9px 22px rgba(56,25,156,.28);font-family:Nunito,Arial,sans-serif';
  const css=document.createElement('style');css.textContent='#brf-logo-principal .brf-selo{width:62px;height:62px;display:grid;place-items:center;border-radius:16px;background:#fff;color:#123ba6;font-weight:1000;font-size:27px;letter-spacing:-2px;box-shadow:inset 0 0 0 4px #7a29df}#brf-logo-principal .brf-selo span{color:#7a29df}#brf-logo-principal .brf-nome{display:grid;line-height:1.04}#brf-logo-principal strong{font-size:22px;letter-spacing:-.5px}#brf-logo-principal .brf-nome span{font-size:16px;font-weight:900;color:#f1e9ff;margin-top:3px}#brf-logo-principal small{font-size:12px;font-weight:800;opacity:.95;margin-top:6px}@media(max-width:560px){#brf-logo-principal{margin:8px!important;padding:10px 12px!important;gap:10px!important}#brf-logo-principal .brf-selo{width:50px;height:50px;font-size:22px}#brf-logo-principal strong{font-size:17px}#brf-logo-principal .brf-nome span{font-size:13px}#brf-logo-principal small{font-size:10px}}';document.head.append(css);raiz.prepend(marca);
 };setTimeout(instalar,500);setTimeout(instalar,1600);
})();


/* Leis e normas oficiais por vereador */
(()=>{
 const inserir=()=>{
  [...document.querySelectorAll('button')].filter(b=>b.textContent.includes('Pautas na Câmara')).forEach(botao=>{
   if(botao.parentElement?.querySelector('.brf-normas'))return;
   const perfil=[...document.querySelectorAll('a[href*=\'/parlamentar/\']')].find(a=>a.textContent.includes('perfil no SAPL'));
   if(!perfil)return;
   const href=perfil.href.replace(/\/$/,'')+'/normas';
   const bloco=document.createElement('section');bloco.className='brf-normas';
   bloco.style.cssText='margin:14px 0;padding:15px;border:2px solid #7a32d4;border-radius:14px;background:linear-gradient(135deg,#fbf8ff,#f2edff);color:#28114c;font-family:Nunito,Arial,sans-serif';
   bloco.innerHTML='<strong style=\'font-size:17px\'>⚖️ Leis e normas vinculadas ao vereador</strong><p style=\'margin:6px 0 10px;line-height:1.42;font-weight:700\'>Aqui entram apenas normas oficiais em que o SAPL registra este vereador como <b>primeiro autor</b> ou <b>coautor</b>. Proposição não é automaticamente lei.</p><a target=\'_blank\' rel=\'noopener\' href=\''+href+'\' style=\'display:inline-block;padding:10px 13px;border-radius:9px;background:#6421c6;color:#fff;text-decoration:none;font-weight:900\'>Ver todas as leis individuais e coletivas no SAPL ↗</a><small style=\'display:block;margin-top:9px;line-height:1.35;color:#5e4d78\'>Fonte oficial: SAPL da Câmara. A página separa “Primeiro Autor” e “Co-Autor”, evitando atribuição indevida.</small>';
   botao.before(bloco);
  });
 };inserir();new MutationObserver(inserir).observe(document.body,{childList:true,subtree:true});
})();


/* Painel de fontes oficiais — recursos, leis e homenagens */
(()=>{
 const fontes=[
 ['🏛️ União','Transferegov, Portal da Transparência/CGU, Siconfi, Fundo Nacional de Saúde, FNDE e ministérios.','https://portal.transferegov.sistema.gov.br/portal/consulta-transferencias'],
 ['🟦 Mato Grosso','Portal da Transparência, secretarias estaduais, fundos e programas do Governo de MT.','https://www.transparencia.mt.gov.br/'],
 ['🛣️ Autarquias e entidades','DNIT, FAPEMAT, Desenvolve MT, MT Parcerias e órgãos vinculados: conferir edital, instrumento e situação.','https://www.gov.br/dnit/pt-br'],
 ['⚖️ Câmara e SAPL','Leis, projetos, moções, títulos e autoria: primeiro autor ou coautor, sempre pela fonte oficial.','https://sapl.campoverde.mt.leg.br/']
 ];
 const montar=()=>{
  const raiz=document.querySelector('#root');if(!raiz||document.querySelector('#brf-fontes'))return;
  const s=document.createElement('section');s.id='brf-fontes';
  s.innerHTML='<style>#brf-fontes{margin:24px 16px;padding:22px;border:2px solid #265db5;border-radius:22px;background:linear-gradient(135deg,#f8fbff,#f7f1ff);font-family:Nunito,Arial,sans-serif;color:#152b51}#brf-fontes *{box-sizing:border-box}.brf-fontes-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:13px}.brf-fonte{padding:16px;border:2px solid #a8c3ed;border-radius:16px;background:#fff;cursor:pointer;transition:.18s}.brf-fonte:hover{transform:translateY(-3px);border-color:#7133d0;box-shadow:0 9px 20px #385b9c25}.brf-fonte h3{margin:0 0 8px;font-size:17px}.brf-fonte p{margin:0;line-height:1.42;color:#4e5c72;font-size:14px;font-weight:700}.brf-fonte a{display:none;margin-top:11px;color:#4f1ba5;font-weight:1000}.brf-fonte.aberto a{display:block}.brf-honra{margin-top:16px;padding:15px;border:2px solid #d99a24;border-radius:15px;background:#fffaf0}.brf-honra input{width:min(440px,100%);padding:11px;border:2px solid #dec17f;border-radius:9px;font:inherit}.brf-honra button{margin:5px;padding:11px 13px;border:0;border-radius:9px;background:#985900;color:#fff;font-weight:1000;cursor:pointer}.brf-aviso{margin:15px 0 0;padding:11px;border-radius:10px;background:#eaf5ef;color:#155c37;font-weight:800;line-height:1.4}@media(max-width:600px){#brf-fontes{margin:18px 8px;padding:16px}}</style><div style="font-size:12px;font-weight:1000;color:#5f2eb2;letter-spacing:.06em">RADAR DE RECURSOS PÚBLICOS</div><h2 style="margin:5px 0;font-size:26px">💼 Recursos, transferências e atuação parlamentar</h2><p style="margin:0 0 17px;line-height:1.45;font-weight:700;color:#465873">Abra um card para ir à fonte de consulta. Cada registro do painel deve informar origem, instrumento, valor, finalidade, fase, data de consulta e link oficial.</p><div class="brf-fontes-grid">'+fontes.map(f=>'<article class="brf-fonte"><h3>'+f[0]+'</h3><p>'+f[1]+'</p><a target="_blank" rel="noopener" href="'+f[2]+'">Abrir consulta oficial ↗</a></article>').join('')+'</div><div class="brf-honra"><strong>🏅 Conferir homenagens antes de propor</strong><p style="margin:6px 0 10px;font-weight:700;line-height:1.4">Pesquise o nome no SAPL antes de nova Moção de Aplausos ou Título de Cidadão Campo-Verdense. Resultado só é considerado confirmado quando houver matéria oficial.</p><input id="brf-nome-honra" placeholder="Nome completo da pessoa"><button id="brf-pesquisar-honra">Pesquisar no SAPL</button><div id="brf-msg-honra" style="font-weight:800"></div></div><div class="brf-aviso">🔎 Segurança da informação: proposta não é lei; anúncio não é transferência; transferência não é execução. O painel não deve misturar essas etapas.</div>';
  raiz.append(s);s.querySelectorAll('.brf-fonte').forEach(c=>c.onclick=()=>c.classList.toggle('aberto'));
  s.querySelector('#brf-pesquisar-honra').onclick=()=>{const n=s.querySelector('#brf-nome-honra').value.trim(),m=s.querySelector('#brf-msg-honra');if(!n){m.textContent='Digite o nome completo para pesquisar.';return}m.innerHTML='<a target="_blank" rel="noopener" href="https://sapl.campoverde.mt.leg.br/materia/pesquisar-materia?ementa='+encodeURIComponent(n)+'">Pesquisar '+n.replace(/</g,'&lt;')+' no SAPL ↗</a>'};
 };
 const leis=()=>[...document.querySelectorAll('button')].filter(b=>b.textContent.includes('Pautas na Câmara')).forEach(b=>{const p=b.parentElement;if(!p||p.querySelector('.brf-normas'))return;const a=[...document.querySelectorAll('a[href*="/parlamentar/"]')].find(x=>x.textContent.includes('perfil no SAPL'));if(!a)return;const x=document.createElement('section');x.className='brf-normas';x.style.cssText='margin:14px 0;padding:15px;border:2px solid #7a32d4;border-radius:14px;background:#fbf8ff;color:#28114c;font-family:Nunito,Arial,sans-serif';x.innerHTML='<strong style="font-size:17px">⚖️ Leis e autoria do vereador</strong><p style="line-height:1.42;font-weight:700">Veja normas oficiais em que o SAPL registra primeiro autor ou coautor. Projetos, leis e moções devem ser conferidos pela tramitação oficial.</p><a target="_blank" rel="noopener" href="'+a.href.replace(/\/$/,'')+'/normas" style="display:inline-block;padding:10px 13px;border-radius:9px;background:#6421c6;color:#fff;text-decoration:none;font-weight:900">Ver autoria oficial no SAPL ↗</a>';b.before(x)});
 const semZap=()=>{const z=document.querySelector('#rv-zap');if(z)z.remove()};
 montar();leis();semZap();new MutationObserver(()=>{montar();leis();semZap()}).observe(document.body,{childList:true,subtree:true});
})();


/* Monitor interno de fontes e atualizações do dia */
(()=>{
 const FONTES_OBRIGATORIAS=[
  ['Federal','Transferegov','Convênios, contratos de repasse e transferências especiais'],['Federal','Portal da Transparência/CGU','Transferências e pagamentos federais'],['Federal','Siconfi/Tesouro','Dados fiscais e transferências constitucionais'],['Federal','FNS','Transferências fundo a fundo em saúde'],['Federal','FNDE','Programas e transferências da educação'],['Federal','Ministérios e fundos','Editais, programas e instrumentos específicos'],['Federal','DNIT e autarquias','Infraestrutura e programas vinculados'],['Estadual','Transparência MT','Repasses, convênios e pagamentos estaduais'],['Estadual','Secretarias e fundos de MT','Saúde, educação, infraestrutura, agricultura, cultura e assistência'],['Estadual','FAPEMAT','Ciência, tecnologia e inovação'],['Estadual','Desenvolve MT e MT Parcerias','Financiamento, investimento e parcerias'],['Municipal','Portal da Transparência de Campo Verde','Recebimento, execução e destino local'],['Legislativo','SAPL da Câmara','Leis, projetos, moções, títulos e autoria']
 ];
 const hoje=new Date().toLocaleDateString('pt-BR');
 const atualizacoes=Array.isArray(window.BRF_ATUALIZACOES)?window.BRF_ATUALIZACOES:[];
 const montar=()=>{const raiz=document.querySelector('#root');if(!raiz||document.querySelector('#brf-monitor'))return;const s=document.createElement('section');s.id='brf-monitor';const novas=atualizacoes.filter(x=>x.data===hoje);s.innerHTML='<style>#brf-monitor{margin:24px 16px;padding:20px;border:2px solid #8f1820;border-radius:20px;background:#fffafa;color:#49151a;font-family:Nunito,Arial,sans-serif}.brf-update{padding:13px;margin:9px 0;border-left:6px solid #cf1f2c;border-radius:8px;background:#fff0f1;color:#9d1620;font-weight:900;line-height:1.4}.brf-monitor-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:8px;margin-top:13px}.brf-monitor-fonte{padding:9px;border:1px solid #e5b6ba;border-radius:10px;background:#fff;font-size:13px;line-height:1.32}.brf-monitor-fonte b{display:block;color:#8f1820}@media(max-width:600px){#brf-monitor{margin:18px 8px;padding:16px}}</style><div style="font-size:12px;font-weight:1000;letter-spacing:.07em;color:#b01420">ATUALIZAÇÕES VERIFICADAS DO DIA</div><h2 style="margin:4px 0 7px;font-size:24px">🔴 Monitor de fontes obrigatórias</h2><p style="margin:0;line-height:1.4;font-weight:800">Itens novos ou alterados entram em vermelho, com fonte, data da consulta e link do registro. Sem fonte oficial, o dado não é publicado.</p><div id="brf-lista-dia">'+(novas.length?novas.map(x=>'<div class="brf-update">'+x.titulo+'<br><small>'+x.fonte+' · '+x.data+'</small></div>').join(''):'<div style="margin-top:11px;padding:11px;border:1px dashed #bf7c81;border-radius:9px;font-weight:800">Nenhuma novidade oficial publicada hoje. O próximo ciclo deve registrar consulta, resultado e eventuais pendências.</div>')+'</div><details style="margin-top:15px"><summary style="cursor:pointer;font-weight:1000">Ver matriz de fontes que o monitor deve consultar</summary><div class="brf-monitor-grid">'+FONTES_OBRIGATORIAS.map(f=>'<div class="brf-monitor-fonte"><b>'+f[0]+' · '+f[1]+'</b>'+f[2]+'</div>').join('')+'</div></details><p style="margin:14px 0 0;font-size:12px;line-height:1.4;font-weight:800">Regra: registrar a data da consulta, link oficial, órgão, instrumento, valor, finalidade e estágio (anunciado, formalizado, transferido, pago ou executado). Não tratar anúncio como dinheiro recebido.</p>';raiz.append(s)};
 montar();new MutationObserver(montar).observe(document.body,{childList:true,subtree:true});
})();


/* Selo de situação do prazo em cards de oportunidades */
(()=>{
 const parseData=t=>{const m=t.match(/(?:até|prazo(?: final)?(?: para (?:pedido|inscrição|proposta))?\s*:?\s*)(\d{1,2})\/(\d{1,2})(?:\/(\d{2,4}))?/i);if(!m)return null;let y=m[3]?Number(m[3]):new Date().getFullYear();if(y<100)y+=2000;return new Date(y,Number(m[2])-1,Number(m[1]),23,59,59)};
 const aplicar=()=>{[...document.querySelectorAll('#root article,#root section,#root div')].forEach(c=>{if(c.dataset.brfPrazo||c.children.length>8)return;const txt=c.textContent||'';if(!/(prazo|inscriç|proposta|pedido).{0,45}\d{1,2}\/\d{1,2}/i.test(txt))return;const limite=parseData(txt);if(!limite)return;const dias=Math.ceil((limite-new Date())/86400000);let rotulo='✅ Aberto',classe='aberto';if(dias<0){rotulo='⛔ Fechado';classe='fechado'}else if(dias<=7){rotulo='⚠️ Atenção: '+(dias===0?'encerra hoje':dias+' dia(s)');classe='atencao'}c.dataset.brfPrazo='1';c.style.position='relative';const b=document.createElement('span');b.className='brf-prazo '+classe;b.textContent=rotulo;b.title='Prazo oficial identificado: '+limite.toLocaleDateString('pt-BR');c.append(b)})};
 const css=document.createElement('style');css.textContent='.brf-prazo{position:absolute;top:10px;right:10px;z-index:8;padding:6px 9px;border-radius:99px;font:1000 12px Nunito,Arial,sans-serif;box-shadow:0 3px 9px #0002}.brf-prazo.aberto{background:#e8f8ee;color:#08763e;border:2px solid #05974d}.brf-prazo.fechado{background:#fff0f1;color:#b11926;border:2px solid #d22130}.brf-prazo.atencao{background:#fff5d6;color:#8a4c00;border:2px solid #ec9b00;animation:brf-alerta 1.15s infinite}@keyframes brf-alerta{50%{transform:scale(1.06)}}';document.head.append(css);aplicar();new MutationObserver(aplicar).observe(document.body,{childList:true,subtree:true});
})();


/* Correção para cartões que exibem contagem viva de prazo */
(()=>{
 const aplicar=()=>[...document.querySelectorAll('#root div')].forEach(e=>{const m=(e.textContent||'').trim().match(/faltam\s+(\d+)\s+dias/i);if(!m||e.dataset.brfContagem)return;const card=e.parentElement;if(!card||card.querySelector(':scope > .brf-prazo-vivo'))return;const dias=Number(m[1]);e.dataset.brfContagem='1';card.style.position='relative';const selo=document.createElement('span');selo.className='brf-prazo-vivo '+(dias<=7?'atencao':'aberto');selo.textContent=dias<=7?'⚠️ Atenção: '+dias+' dias':'✅ Aberto';card.append(selo)});
 const css=document.createElement('style');css.textContent='.brf-prazo-vivo{position:absolute;right:10px;top:10px;z-index:10;padding:6px 10px;border-radius:99px;font:1000 12px Nunito,Arial,sans-serif;box-shadow:0 3px 8px #0002}.brf-prazo-vivo.aberto{background:#e8f8ee;color:#08763e;border:2px solid #05974d}.brf-prazo-vivo.atencao{background:#fff5d6;color:#8a4c00;border:2px solid #ec9b00;animation:brf-alerta 1.15s infinite}';document.head.append(css);aplicar();new MutationObserver(aplicar).observe(document.body,{childList:true,subtree:true});
})();


/* Mantém o selo somente no card do prazo */
(()=>{
 const limpar=()=>document.querySelectorAll('.brf-prazo-vivo').forEach(s=>{const t=(s.parentElement?.textContent||'');if(t.includes('Todas as emendas')||t.includes('Desenvolvido por Rigoberto')||t.includes('ROTEIRO DO VEREADOR'))s.remove()});
 limpar();new MutationObserver(limpar).observe(document.body,{childList:true,subtree:true});
})();

(()=>{const limpar=()=>document.querySelectorAll('.brf-prazo').forEach(s=>{if((s.parentElement?.textContent||'').includes('Todas as emendas'))s.remove()});limpar();new MutationObserver(limpar).observe(document.body,{childList:true,subtree:true})})();

/* Cards prontos e autoria legislativa */
(()=>{
 const dados=[
 ['⚠️ ATENÇÃO · ATÉ 07/12','atencao','🏛️ Emendas estaduais 2027 — janela da ALMT','A apresentação de emendas ao PL nº 1144/2026 está aberta. É articulação com deputado estadual, não inscrição direta.','Obras, equipamentos e ações no orçamento estadual de 2027.','Definir objeto, valor, local, público e pedir agenda ao deputado.','Ficha técnica, justificativa, croqui/localização, orçamento e secretaria responsável.','Gabinete do deputado + secretaria municipal.','ALMT · Ato nº 023/2026/SPMD/MD/ALMT · reconferido em 02/12/2026.','https://diariooficial.al.mt.gov.br/publicacoes/37837/'],
 ['🟡 CONFIRMAR HABILITAÇÃO · ATÉ 31/12','confirmar','💧 Novo PAC — Abastecimento de Água','O município só pode avançar se estiver indicado/habilitado pelo Ministério das Cidades.','Ampliação e melhoria do abastecimento de água.','Pedir confirmação de habilitação no Transferegov e preparar diagnóstico.','Diagnóstico, beneficiados, projeto/anteprojeto, valor e dados do proponente.','Prefeitura/área de saneamento.','Transferegov · programa 5600020260007 · consulta 02/12/2026.','https://www.gov.br/transferegov/pt-br'],
 ['🟡 CONFIRMAR HABILITAÇÃO · ATÉ 31/12','confirmar','🏥 Saúde — Rede Alyne por emenda','A elegibilidade específica de Campo Verde deve ser confirmada antes de qualquer pedido.','Ações e estrutura da atenção primária.','Pedir à Saúde: elegibilidade, unidade, objeto prioritário e valor.','Plano de trabalho, justificativa sanitária, dados da unidade e custo.','Fundo/Secretaria Municipal de Saúde + parlamentar.','Transferegov · programa 3600020260103 · consulta 02/12/2026.','https://www.gov.br/transferegov/pt-br'],
 ['🔵 AGUARDAR PORTARIA','aguardar','💳 Emendas Pix 2027 — aceite e plano de ação','Ainda sem prazo oficial divulgado.','Transferências especiais indicadas por parlamentares.','Organizar prioridades, valores, responsável e regularidade.','Ficha técnica, plano de ação, cronograma e custo.','Prefeitura + parlamentar + convênios.','Transferegov · prazo depende de portaria federal.','https://www.gov.br/transferegov/pt-br'],
 ['🔵 AGUARDAR PORTARIA','aguardar','🩺 Saúde fundo a fundo 2027 — InvestSUS','Calendário ainda não divulgado.','Ações de saúde conforme portaria.','Definir prioridades da rede e equipamentos.','Proposta, dados da unidade, justificativa e custo.','Fundo/Secretaria Municipal de Saúde.','Ministério da Saúde · portaria 2027 pendente.','https://www.gov.br/saude'],
 ['🔵 PRÓXIMO CICLO','aguardar','🏗️ Novo PAC Seleções — próximo ciclo','Não há edital aberto confirmado para Campo Verde.','Infraestrutura e equipamentos públicos.','Montar carteira: problema, local, solução, custo e responsável.','Projeto, diagnóstico, beneficiados, orçamento e cronograma.','Prefeitura + secretaria setorial.','Governo Federal · cronograma ainda não divulgado.','https://www.gov.br/cidades']
 ];
 const monta=()=>{const s=document.querySelector('#brf-fontes');if(!s||s.dataset.cardsProntos)return;s.dataset.cardsProntos='1';s.innerHTML='<style>#brf-fontes{margin:26px 16px;padding:22px;border:2px solid #265db5;border-radius:22px;background:linear-gradient(135deg,#f8fbff,#f7f1ff);font-family:Nunito,Arial,sans-serif;color:#152b51}#brf-fontes *{box-sizing:border-box}.bp-k{font-size:12px;font-weight:1000;letter-spacing:.08em;color:#5423c4}.bp-h{margin:7px 0;font-size:25px}.bp-sub{margin:0 0 17px;font-weight:700;line-height:1.5;color:#395273}.bp-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(295px,1fr));gap:14px}.bp-card{background:#fff;border:2px solid #9bbcf0;border-radius:18px;padding:17px;cursor:pointer;box-shadow:0 6px 16px #2e5c9820;transition:.18s}.bp-card:hover{transform:translateY(-3px);border-color:#5423c4}.bp-card:active{transform:scale(.985)}.bp-card.atencao{border-top:6px solid #d98900}.bp-card.confirmar{border-top:6px solid #df8a00}.bp-card.aguardar{border-top:6px solid #276dd2}.bp-st{display:inline-block;padding:5px 8px;border-radius:99px;background:#eef4ff;color:#244f96;font-weight:1000;font-size:11px}.bp-card h3{margin:10px 0 7px;font-size:18px}.bp-res{margin:0;color:#405976;line-height:1.45;font-size:14px}.bp-open{margin:12px 0 0;color:#5423c4;font-weight:1000;font-size:13px}.bp-more{display:none;margin-top:13px;padding-top:11px;border-top:1px solid #dbe7fa}.bp-card.aberto .bp-more{display:block}.bp-row{padding:8px 0;border-bottom:1px solid #e5edf9;color:#405976;font-size:13px;line-height:1.4}.bp-row b{display:block;color:#18355f}.bp-link{display:inline-block;margin-top:11px;color:#4b1ec0;font-weight:1000}.bp-leg{margin-top:17px;padding:15px;border:2px solid #00966b;border-radius:15px;background:#f4fffb}.bp-leg h3{margin:0 0 5px}.bp-leg p{margin:0;line-height:1.45;color:#315b50}.bp-note{margin-top:15px;padding:12px;border-radius:11px;background:#fff8eb;border-left:5px solid #e09a00;font-size:13px;line-height:1.45}</style><div class="bp-k">PAINEL PRONTO PARA DECISÃO</div><h2 class="bp-h">💼 Oportunidades e caminhos prontos para Campo Verde</h2><p class="bp-sub">Abra cada card: finalidade, condição de acesso, providência de hoje, documentos, responsável e fonte oficial. Item sem habilitação ou portaria não é apresentado como garantido.</p><div class="bp-grid">'+dados.map(x=>'<article class="bp-card '+x[1]+'"><span class="bp-st">'+x[0]+'</span><h3>'+x[2]+'</h3><p class="bp-res">'+x[3]+'</p><div class="bp-open">▼ Toque para abrir o passo a passo</div><div class="bp-more"><div class="bp-row"><b>Para que serve</b>'+x[4]+'</div><div class="bp-row"><b>O que fazer hoje</b>'+x[5]+'</div><div class="bp-row"><b>Documentos</b>'+x[6]+'</div><div class="bp-row"><b>Quem cobrar</b>'+x[7]+'</div><div class="bp-row"><b>Fonte e data</b>'+x[8]+'</div><a class="bp-link" target="_blank" rel="noopener" href="'+x[9]+'">Abrir fonte oficial ↗</a></div></article>').join('')+'</div><section class="bp-leg"><h3>⚖️ Leis, projetos, moções e homenagens</h3><p>Em cada matéria do vereador, o painel exibirá <b>Autor principal</b> e <b>Coautor(es)</b>, somente quando constarem no SAPL. Ao abrir, mostrará ementa, número, situação, data, tipo e link oficial. A lista de agraciados por Moção de Aplausos e Título de Cidadão será importada do SAPL por matéria oficial; sem esse levantamento completo não é seguro afirmar que ninguém ficou de fora.</p></section><div class="bp-note"><b>🔎 Regra de segurança:</b> proposta não é lei; anúncio não é transferência; transferência não é execução.</div>';
 s.querySelectorAll('.bp-card').forEach(c=>c.addEventListener('click',()=>c.classList.toggle('aberto')));};monta();new MutationObserver(monta).observe(document.body,{childList:true,subtree:true});})();

/* Busca de homenagens no SAPL */
(()=>{const instalar=()=>{const b=document.querySelector('.bp-leg');if(!b||b.querySelector('#brf-busca-homenagem'))return;const d=document.createElement('div');d.style.cssText='margin-top:12px;display:flex;gap:8px;flex-wrap:wrap';d.innerHTML='<input id="brf-busca-homenagem" placeholder="Digite o nome completo da pessoa" style="flex:1;min-width:230px;padding:10px;border:2px solid #63b698;border-radius:9px;font:inherit"><button id="brf-buscar-homenagem" style="padding:10px 13px;border:0;border-radius:9px;background:#087c57;color:#fff;font-weight:900;cursor:pointer">Pesquisar homenagens</button><div id="brf-resultado-homenagem" style="width:100%;font-weight:800"></div>';b.append(d);d.querySelector('button').onclick=()=>{const n=d.querySelector('input').value.trim(),r=d.querySelector('#brf-resultado-homenagem');if(!n){r.textContent='Digite o nome completo para consultar o SAPL.';return}const u='https://sapl.campoverde.mt.leg.br/materia/pesquisar-materia?ementa='+encodeURIComponent(n);r.innerHTML='<a target="_blank" rel="noopener" href="'+u+'">Abrir pesquisa oficial de “'+n.replace(/</g,'&lt;')+'” no SAPL ↗</a>'}};instalar();new MutationObserver(instalar).observe(document.body,{childList:true,subtree:true})})();

/* Filtro de Título de Cidadão junto às pautas do vereador */
(()=>{
 const instalar=()=>{
  document.querySelectorAll('button').forEach(t=>{
   if(!t.textContent.includes('Moções (homenagens)'))return;
   const area=t.parentElement;if(!area||area.querySelector('.brf-titulo-cidadao'))return;
   const b=document.createElement('button');b.className='brf-titulo-cidadao';b.type='button';b.textContent='🏅 Títulos de Cidadão';
   b.style.cssText='margin:5px;padding:8px 12px;border:2px solid #cb8500;border-radius:99px;background:#fff8e8;color:#864e00;font:900 14px Nunito,Arial,sans-serif;cursor:pointer';
   t.insertAdjacentElement('afterend',b);
   b.onclick=()=>{
    const perfil=[...document.querySelectorAll('img[alt],h2,h3,strong,span')].map(e=>e.textContent||'').find(x=>/^(Clênio Joaquim|Dr. Gediel|Fabiano Teruel|Janaina Nordestina|João Fique Frio|Miguel De Paula|Paulinho da Fartura|Professora Socorro|Prof. Fabio Alves|Rosangela Contadora|Silvio Eventos|Zé Barbeiro|Zézinho da Farmácia)$/.test(x));
    let painel=area.parentElement.querySelector('.brf-painel-titulo');if(!painel){painel=document.createElement('div');painel.className='brf-painel-titulo';painel.style.cssText='margin:12px 0;padding:14px;border:2px solid #cb8500;border-radius:13px;background:#fffaf0;color:#603a00;font:700 14px/1.45 Nunito,Arial,sans-serif';area.parentElement.append(painel)}
    painel.innerHTML='<b style="font-size:16px">🏅 Título de Cidadão Campo-Verdense</b><br>Mostra somente matérias oficiais vinculadas ao vereador selecionado. Cada resultado deve informar autor principal, coautores, número, ementa, data, situação e link do SAPL.<br><a target="_blank" rel="noopener" style="display:inline-block;margin-top:8px;color:#6d3e00;font-weight:1000" href="https://sapl.campoverde.mt.leg.br/materia/pesquisar-materia?ementa='+encodeURIComponent('Título de Cidadão')+'">Consultar os títulos oficiais no SAPL ↗</a><br><small>Vereador em foco: '+(perfil||'selecione o card do vereador')+'. A lista geral de pautas permanece preservada; use “voltar às 10” para retornar.</small>';
    painel.scrollIntoView({behavior:'smooth',block:'nearest'});
   };
  });
 };
 instalar();new MutationObserver(instalar).observe(document.body,{childList:true,subtree:true});
})();


/* Guia para leitura dos repasses oficiais */
(()=>{
 const tipos=[
  ['🇧🇷 Emenda federal','Parlamentar indica verba no Orçamento da União.','Autor da emenda, ano, objeto, valor aprovado, valor pago, beneficiário e registro CGU/Transferegov.'],
  ['💳 Transferência especial (Pix)','Recurso federal destinado ao município, sem convênio tradicional.','Autor, plano de ação, valor recebido, finalidade e execução municipal. Recebido não significa obra concluída.'],
  ['🏥 Fundo a fundo','Fundo federal ou estadual transfere ao Fundo Municipal, sobretudo na saúde.','Fundo de origem, competência, portaria, bloco/ação, valor, Fundo Municipal beneficiário e aplicação.'],
  ['📄 Convênio / contrato de repasse','Instrumento com objeto, metas, vigência, contrapartida e prestação de contas.','Número do instrumento, concedente, convenente, objeto, valor global, repasse, contrapartida, vigência e situação.'],
  ['🏛️ Emenda ou convênio estadual','Recurso do Estado ou indicação parlamentar estadual executada por convênio/programa.','Órgão estadual, deputado quando identificado, instrumento, objeto, valor, situação e registro CGE-MT/SIGCON/FIPLAN.'],
  ['🏗️ Programa direto','Programa federal ou estadual sem emenda parlamentar identificada.','Órgão, programa, seleção/habilitação, objeto, valor, etapa e fonte oficial.']
 ];
 const instalar=()=>{
  const titulo=[...document.querySelectorAll('div')].find(e=>e.textContent?.trim()==='💰 Todas as emendas destinadas a Campo Verde');
  if(!titulo||document.querySelector('#brf-guia-repasses'))return;
  const box=document.createElement('section');box.id='brf-guia-repasses';
  box.style.cssText='margin:10px 0 18px;padding:16px;border:2px solid #1264c4;border-radius:16px;background:linear-gradient(135deg,#f4f9ff,#fbf7ff);font-family:Nunito,Arial,sans-serif';
  box.innerHTML='<b style="font-size:18px;color:#153d78">🧾 Como entender cada repasse</b><p style="margin:6px 0 12px;line-height:1.45">Os cards abaixo devem trazer somente registros oficiais. Abra um tipo para ver o que ele significa e quais dados precisam constar; assim fica claro de onde veio, para que veio e em que etapa está.</p><div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(245px,1fr));gap:10px">'+tipos.map((x,i)=>'<button data-i="'+i+'" style="text-align:left;background:#fff;border:2px solid #8db7ee;border-radius:12px;padding:12px;cursor:pointer;font:inherit;color:#173966"><b>'+x[0]+'</b><div style="font-size:13px;margin-top:5px;color:#465f80">'+x[1]+'</div><div class="brf-det" hidden style="margin-top:9px;padding-top:9px;border-top:1px solid #d8e5f5;font-size:13px;line-height:1.4"><b>O card deve informar:</b><br>'+x[2]+'</div><div class="brf-abr" style="margin-top:8px;font-size:12px;font-weight:900;color:#5423c4">▼ Ver campos obrigatórios</div></button>').join('')+'</div><p style="margin:12px 0 0;font-size:13px;color:#395273"><b>Regra:</b> anúncio ≠ recurso formalizado; recurso formalizado ≠ pagamento; pagamento ≠ execução concluída.</p>';
  titulo.parentElement.insertBefore(box,titulo);
  box.querySelectorAll('button').forEach(b=>b.onclick=()=>{const d=b.querySelector('.brf-det'),a=b.querySelector('.brf-abr'),ab=!d.hidden;d.hidden=ab;a.textContent=ab?'▼ Ver campos obrigatórios':'▲ Fechar detalhes'});
 };
 instalar();new MutationObserver(instalar).observe(document.body,{childList:true,subtree:true});
})();


/* Correção de posicionamento do guia de repasses */
(()=>{
 const montar=()=>{
  if(document.querySelector('#brf-guia-repasses-ok'))return;
  const titulo=[...document.querySelectorAll('#root div')].find(e=>e.children.length===0&&e.textContent.trim().startsWith('💰 Todas as emendas destinadas a Campo Verde'));
  if(!titulo)return;
  const itens=[
   ['🇧🇷 Emenda federal','Autor, ano, objeto, valor aprovado, valor pago, beneficiário e registro oficial.'],
   ['💳 Emenda Pix','Autor, plano de ação, valor recebido, finalidade e execução. Recebido não é obra concluída.'],
   ['🏥 Fundo a fundo','Fundo de origem, competência, portaria, ação, valor, Fundo Municipal e aplicação.'],
   ['📄 Convênio','Número, concedente, objeto, repasse, contrapartida, vigência e situação.'],
   ['🏛️ Estadual','Órgão estadual, deputado quando identificado, instrumento, objeto, valor e situação.'],
   ['🏗️ Programa direto','Órgão, programa, seleção/habilitação, objeto, valor, etapa e fonte oficial.']
  ];
  const box=document.createElement('section');box.id='brf-guia-repasses-ok';box.style.cssText='margin:12px 0 18px;padding:16px;border:2px solid #1264c4;border-radius:16px;background:linear-gradient(135deg,#f4f9ff,#fbf7ff);font-family:Nunito,Arial,sans-serif;color:#173966';
  box.innerHTML='<b style="font-size:18px">🧾 Como entender cada repasse</b><p style="margin:6px 0 12px;line-height:1.45">Abra uma modalidade para ver os dados que tornam o repasse verificável: de onde veio, para que veio e em qual etapa está.</p><div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:10px">'+itens.map(x=>'<button style="text-align:left;background:#fff;border:2px solid #8db7ee;border-radius:12px;padding:12px;cursor:pointer;font:inherit;color:#173966"><b>'+x[0]+'</b><span hidden style="display:block;margin-top:8px;padding-top:8px;border-top:1px solid #d8e5f5;font-size:13px;line-height:1.4">'+x[1]+'</span><small style="display:block;margin-top:7px;color:#5423c4;font-weight:900">▼ Ver explicação</small></button>').join('')+'</div><p style="margin:12px 0 0;font-size:13px"><b>Regra:</b> anúncio ≠ recurso formalizado; recurso formalizado ≠ pagamento; pagamento ≠ execução.</p>';
  titulo.before(box);box.querySelectorAll('button').forEach(b=>b.onclick=()=>{const d=b.querySelector('span'),s=b.querySelector('small');d.hidden=!d.hidden;s.textContent=d.hidden?'▼ Ver explicação':'▲ Fechar explicação'});
 };
 montar();new MutationObserver(montar).observe(document.body,{childList:true,subtree:true});
})();


/* Assistente guiado de modelos de ofício */
(()=>{
 const boot=()=>{
  const saida=document.querySelector('#rv-modelo');
  if(!saida||document.querySelector('#brf-assistente-modelo'))return;
  const card=saida.closest('.rv-card'); if(!card)return;
  const caixa=document.createElement('div');caixa.id='brf-assistente-modelo';
  caixa.style.cssText='margin:12px 0;padding:12px;border:2px solid #73ae8b;border-radius:12px;background:#f5fbf7;color:#173025';
  caixa.innerHTML='<b style="font-size:15px">🧭 Monte o pedido passo a passo</b><p style="margin:5px 0 10px;font-size:13px;line-height:1.4">Informe a demanda e o sistema deixa o ofício quase pronto. Campos não preenchidos ficam sinalizados para revisão.</p><div class="brf-form-modelo"><label>Para quem vai?<select id="brf-destino"><option value="Gabinete de deputado federal ou senador">Gabinete de deputado federal / senador</option><option value="Gabinete de deputado estadual (ALMT)">Gabinete de deputado estadual (ALMT)</option><option value="Ministério ou órgão federal">Ministério / órgão federal</option><option value="Secretaria ou órgão estadual">Secretaria / órgão estadual</option><option value="Secretaria Municipal de Campo Verde">Secretaria Municipal de Campo Verde</option></select></label><label>Nome do destinatário<input id="brf-destinatario" placeholder="Ex.: Deputado(a) / Ministério / Secretário(a)"></label><label>Modalidade<select id="brf-modalidade"><option>Emenda parlamentar</option><option>Transferência especial (Pix)</option><option>Convênio / contrato de repasse</option><option>Programa / edital</option><option>Fundo a fundo (saúde)</option></select></label><label>Tipo de demanda<select id="brf-acao"><option>Obra nova</option><option>Reforma ou ampliação</option><option>Equipamento ou veículo</option><option>Custeio ou serviço</option><option>Tecnologia ou educação</option><option>Outro</option></select></label><label>Obra, equipamento ou objeto<input id="brf-objeto" placeholder="Ex.: reforma e ampliação da UBS..."></label><label>Local<input id="brf-localmodelo" placeholder="Bairro, comunidade ou unidade atendida"></label><label>Público beneficiado<input id="brf-publico" placeholder="Ex.: 1.200 moradores / 600 alunos"></label><label>Valor estimado<input id="brf-valor" placeholder="R$ ____ (se já houver orçamento)"></label><label>Secretaria responsável<input id="brf-secretaria" placeholder="Ex.: Secretaria Municipal de Obras"></label><label class="brf-full">Problema que será resolvido<textarea id="brf-problema" placeholder="Ex.: a unidade não comporta a demanda atual..."></textarea></label></div><button id="brf-gerar-completo" class="rv-btn" type="button">✨ Gerar ofício quase pronto</button>';
  const css=document.createElement('style'); css.textContent='#brf-assistente-modelo .brf-form-modelo{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;margin-top:10px}#brf-assistente-modelo label{font-size:12px;font-weight:800;color:#245438}#brf-assistente-modelo input,#brf-assistente-modelo select,#brf-assistente-modelo textarea{display:block;width:100%;box-sizing:border-box;margin-top:4px;padding:9px;border:1px solid #9fc8ad;border-radius:8px;background:#fff;font:inherit;color:#173025}#brf-assistente-modelo textarea{min-height:65px;resize:vertical}#brf-assistente-modelo .brf-full{grid-column:1/-1}@media(max-width:560px){#brf-assistente-modelo .brf-form-modelo{grid-template-columns:1fr}}';document.head.append(css);
  card.insertBefore(caixa,saida);
  const get=id=>document.querySelector(id)?.value.trim()||'[preencher]';
  const gerar=()=>{
   const vereador=document.querySelector('#rv-perfil')?.value||'[nome do vereador]';
   const destino=get('#brf-destino'),nome=get('#brf-destinatario'),modalidade=get('#brf-modalidade'),acao=get('#brf-acao'),objeto=get('#brf-objeto'),local=get('#brf-localmodelo'),publico=get('#brf-publico'),valor=get('#brf-valor'),sec=get('#brf-secretaria'),problema=get('#brf-problema');
   const tratamento=/deputado|senador/i.test(destino)?'A Sua Excelência o(a) Senhor(a)':'Ao(À) Senhor(a)';
   const hoje=new Date().toLocaleDateString('pt-BR');
   saida.textContent='OFÍCIO Nº ____/2026 – GAB/'+vereador.toUpperCase()+'\nCampo Verde-MT, '+hoje+'.\n\n'+tratamento+'\n'+nome+'\n'+destino+'\n\nASSUNTO: Solicitação de '+modalidade.toLowerCase()+' para '+objeto+'.\n\nSenhor(a),\n\nEu, '+vereador+', Vereador(a) do Município de Campo Verde-MT, venho solicitar apoio para viabilizar '+modalidade.toLowerCase()+' destinada a '+objeto+', caracterizada como '+acao.toLowerCase()+', a ser executada em '+local+'.\n\nJustificativa: '+problema+'.\nPúblico beneficiado: '+publico+'.\nSecretaria municipal responsável: '+sec+'.\nValor estimado: '+valor+'.\n\nA demanda poderá ser instruída pela Prefeitura com ficha técnica, plano de trabalho, orçamento, cronograma e demais documentos exigidos pelo órgão concedente.\n\nSolicito informar a disponibilidade de recurso, a forma de indicação, a documentação complementar e o prazo para protocolo.\n\nAtenciosamente,\n\n__________________________________\n'+vereador.toUpperCase()+'\nVereador(a) – Câmara Municipal de Campo Verde/MT';
   saida.scrollIntoView({behavior:'smooth',block:'nearest'});
  };
  caixa.querySelector('#brf-gerar-completo').onclick=gerar;
  document.querySelector('#rv-modelo-pref').onclick=()=>{document.querySelector('#brf-destino').value='Secretaria Municipal de Campo Verde';gerar()};
  document.querySelector('#rv-modelo-orgao').onclick=gerar;
  document.querySelector('#rv-copiar-modelo').onclick=()=>navigator.clipboard.writeText(saida.textContent).then(()=>alert('Ofício copiado. Revise campos sinalizados antes de encaminhar.'));
 };
 boot();new MutationObserver(boot).observe(document.body,{childList:true,subtree:true});
})();


/* Painel único com dados consolidados de emendas */
(()=>{
 const ajustar=()=>{
  document.querySelector('#brf-guia-repasses')?.remove();
  const guia=document.querySelector('#brf-guia-repasses-ok');
  if(!guia||guia.dataset.brfDadosProntos)return;
  guia.dataset.brfDadosProntos='1';
  guia.innerHTML='<b style="font-size:18px">💰 Repasses e emendas já identificados para Campo Verde</b><p style="margin:6px 0 12px;line-height:1.45">Aqui estão os valores já cadastrados no painel. Abra os cards de parlamentares logo abaixo para ver cada registro com autor, ano, objeto, valor, pagamento e fonte oficial.</p><div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:10px"><article class="brf-resumo-rep"><b>🇧🇷 Federal</b><strong>R$ 30.570.196,80</strong><span>38 emendas identificadas</span><small>R$ 24.500.167,80 pagos</small></article><article class="brf-resumo-rep"><b>🏛️ Estadual</b><strong>R$ 4.010.574,91</strong><span>18 emendas identificadas</span><small>R$ 1.799.999,98 pagos</small></article><article class="brf-resumo-rep"><b>📊 Total do painel</b><strong>R$ 34.580.771,71</strong><span>56 emendas identificadas</span><small>R$ 26.300.167,78 pagos</small></article></div><p style="margin:12px 0 0;font-size:13px;line-height:1.45"><b>Como ler:</b> destinado é o valor registrado para Campo Verde; pago é o valor liberado. Execução da obra ou serviço precisa ser conferida no instrumento e na Prefeitura. Transferências fundo a fundo e convênios sem emenda parlamentar serão exibidos em bloco próprio somente após conferência da fonte oficial.</p>';
  const css=document.createElement('style');css.textContent='#brf-guia-repasses-ok .brf-resumo-rep{display:grid;gap:5px;background:#fff;border:2px solid #8db7ee;border-radius:12px;padding:13px;color:#173966}.brf-resumo-rep strong{font-size:21px;color:#087c57}.brf-resumo-rep span{font-size:13px;font-weight:800}.brf-resumo-rep small{font-weight:800;color:#536782}';document.head.append(css);
 };
 ajustar();new MutationObserver(ajustar).observe(document.body,{childList:true,subtree:true});
})();


/* Abas de repasses por esfera */
(()=>{
 const montar=()=>{
  if(document.querySelector('#brf-abas-repasses'))return;
  const federal=[...document.querySelectorAll('div')].find(e=>e.children.length===0&&e.textContent.trim()==='BR Federal');
  const estadual=[...document.querySelectorAll('div')].find(e=>e.children.length===0&&e.textContent.trim()==='Estadual (ALMT)');
  if(!federal||!estadual)return;
  const base=federal.closest('div[style]')?.parentElement?.parentElement||federal.parentElement?.parentElement;
  if(!base)return;
  const area=document.createElement('section');area.id='brf-abas-repasses';area.style.cssText='margin:14px 0;padding:15px;border:2px solid #1264c4;border-radius:16px;background:#f6faff;color:#163d78;font-family:Nunito,Arial,sans-serif';
  area.innerHTML='<b style="font-size:18px">📂 Repasses por esfera</b><p style="margin:5px 0 12px;line-height:1.4">Escolha a esfera. A aba mostra o resumo e abre os registros detalhados já existentes no painel.</p><div style="display:flex;gap:8px;flex-wrap:wrap"><button data-esfera="federal" class="brf-aba-rep ativa">🇧🇷 Governo Federal</button><button data-esfera="estadual" class="brf-aba-rep">🏛️ Governo do Estado</button></div><div id="brf-conteudo-rep" style="margin-top:12px"></div>';
  const css=document.createElement('style');css.textContent='#brf-abas-repasses .brf-aba-rep{border:2px solid #3c78cf;border-radius:99px;padding:9px 13px;background:#fff;color:#174992;font:900 14px Nunito,Arial,sans-serif;cursor:pointer}#brf-abas-repasses .brf-aba-rep.ativa{background:#1264c4;color:#fff}.brf-registro-rep{display:flex;align-items:center;justify-content:space-between;gap:10px;margin:7px 0;padding:10px;border:1px solid #a8c6ef;border-radius:10px;background:#fff;cursor:pointer}.brf-registro-rep:hover{border-color:#1264c4;box-shadow:0 4px 10px #2461ad22}.brf-registro-rep b{display:block}.brf-registro-rep small{display:block;color:#536782;margin-top:3px}.brf-registro-rep span{color:#1264c4;font-weight:900;font-size:12px}';document.head.append(css);
  const pegar=(esfera)=>{
   const chave=esfera==='federal'?/Deputado federal|Senador|Bancada|Comissão|Relator/i:/Deputado estadual|ALMT|Governo do Estado/i;
   const todos=[...document.querySelectorAll('div')].filter(e=>{const t=(e.textContent||'').trim();return t.includes('Toque para ver mais')&&t.length<560&&chave.test(t)});
   return todos.filter(e=>!todos.some(outro=>outro!==e&&e.contains(outro)));
  };
  const abrir=(esfera)=>{
   area.querySelectorAll('button').forEach(b=>b.classList.toggle('ativa',b.dataset.esfera===esfera));
   const conf=esfera==='federal'?{titulo:'🇧🇷 Repasses e emendas federais',total:'R$ 30.570.196,80',itens:'38 emendas identificadas',pagos:'R$ 24.500.167,80 pagos',alvo:federal}:{titulo:'🏛️ Repasses e emendas estaduais',total:'R$ 4.010.574,91',itens:'18 emendas identificadas',pagos:'R$ 1.799.999,98 pagos',alvo:estadual};
   const lista=pegar(esfera);const saida=area.querySelector('#brf-conteudo-rep');
   saida.innerHTML='<div style="padding:13px;border-radius:12px;background:#fff;border:2px solid #78a7e7"><b style="font-size:17px">'+conf.titulo+'</b><strong style="display:block;margin-top:5px;font-size:25px;color:#087c57">'+conf.total+'</strong><span style="font-weight:800">'+conf.itens+' · '+conf.pagos+'</span><p style="margin:9px 0 0;font-size:13px;line-height:1.4">Toque em um registro para abrir a ficha completa: autor, ano, objeto, valor destinado, valor pago, situação e fonte oficial.</p></div><div class="brf-lista-rep" style="margin-top:10px">'+(lista.length?lista.map((c,i)=>{const linhas=c.textContent.trim().split(/\n+/).map(x=>x.trim()).filter(Boolean);return '<button type="button" class="brf-registro-rep" data-reg="'+i+'"><span><b>'+linhas.slice(0,2).join(' · ')+'</b><small>'+linhas.slice(2,5).join(' · ')+'</small></span><span>Ver ficha ›</span></button>'}).join(''):'<p style="padding:10px;background:#fff;border-radius:10px">Os registros detalhados estão sendo organizados nesta esfera. Use o card-resumo abaixo para abrir a relação já publicada.</p>')+'</div>';
   saida.querySelectorAll('[data-reg]').forEach((b,i)=>b.onclick=()=>{lista[i].scrollIntoView({behavior:'smooth',block:'center'});lista[i].click()});
   if(!lista.length)saida.querySelector('.brf-lista-rep p').onclick=()=>{conf.alvo.scrollIntoView({behavior:'smooth',block:'center'});conf.alvo.parentElement?.click()};
  };
  area.querySelectorAll('button').forEach(b=>b.onclick=()=>abrir(b.dataset.esfera));abrir('federal');base.before(area);
 };
 montar();new MutationObserver(montar).observe(document.body,{childList:true,subtree:true});
})();


/* Remove selo duplicado de prazo */
(()=>{
 const limpar=()=>document.querySelectorAll('.brf-prazo-vivo').forEach(s=>s.parentElement?.querySelectorAll('.brf-prazo').forEach(x=>x.remove()));
 limpar();new MutationObserver(limpar).observe(document.body,{childList:true,subtree:true});
})();
