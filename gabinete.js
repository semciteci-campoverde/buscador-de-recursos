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
