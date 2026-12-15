(() => {
  "use strict";
  const ideias = [
    {area:"Saúde", titulo:"Acompanhar exames agendados nas UBS", base:"Indicação 439/2026: agendamento de exames nas unidades de saúde.", acao:"Solicitar à Secretaria de Saúde os tempos de espera, a capacidade do laboratório e um plano de melhoria.", instrumento:"Requerimento de informações e acompanhamento da indicação", fonte:"https://sapl.campoverde.mt.leg.br/sessao/514/resumo", termos:["saude","hospital","unidade basica","exame"]},
    {area:"Educação", titulo:"Monitorar frequência e busca ativa escolar", base:"Indicação 433/2026: frequência diária e comunicação com responsáveis.", acao:"Solicitar diagnóstico agregado de frequência, fluxo de busca ativa e articulação com a rede de proteção.", instrumento:"Requerimento e acompanhamento da indicação", fonte:"https://sapl.campoverde.mt.leg.br/sessao/513/resumo", termos:["educacao","escola","escolar","creche"]},
    {area:"Segurança e trânsito", titulo:"Avaliar segurança viária na Agrovila", base:"Indicação 449/2026 propõe medidas de redução de velocidade na MT-403.", acao:"Solicitar estudo técnico e cronograma à SINFRA e aos órgãos de trânsito.", instrumento:"Indicação e acompanhamento junto ao Estado", fonte:"https://sapl.campoverde.mt.leg.br/materia/7728", termos:["transito","sinalizacao","rodovia"]},
    {area:"Moradia", titulo:"Acompanhar regularização no Córrego do Ouro", base:"Indicação 454/2026 trata de regularização fundiária na comunidade.", acao:"Pedir diagnóstico, etapas, previsão de atendimento e situação dos processos.", instrumento:"Requerimento e fiscalização", fonte:"https://sapl.campoverde.mt.leg.br/materia/7733", termos:["habitacao","moradia","regularizacao fundiaria"]},
    {area:"Infraestrutura", titulo:"Planejar drenagem no São Lourenço", base:"Indicação 455/2026 solicita estudos de drenagem urbana.", acao:"Pedir mapeamento de pontos críticos, projeto técnico, estimativa de custo e possível financiamento.", instrumento:"Requerimento e acompanhamento da indicação", fonte:"https://sapl.campoverde.mt.leg.br/materia/7734", termos:["drenagem","aguas pluviais","pavimentacao"]},
    {area:"Acessibilidade", titulo:"Estudar calçadas acessíveis na Marechal Cândido Rondon", base:"Indicação 452/2026 propõe calçadas entre a BR-070 e a Avenida Mato Grosso.", acao:"Pedir diagnóstico de barreiras, projeto, custo e definição de responsabilidades.", instrumento:"Indicação e fiscalização", fonte:"https://sapl.campoverde.mt.leg.br/materia/7731", termos:["acessibilidade","calcada","passeio publico"]},
    {area:"Esporte e lazer", titulo:"Priorizar manutenção e segurança de quadras e parques", base:"Indicação 446/2026 trata de drenagem e areia nas quadras do Parque das Araras.", acao:"Solicitar vistoria dos equipamentos públicos, prioridades, orçamento e cronograma de manutenção.", instrumento:"Requerimento de diagnóstico e indicação", fonte:"https://sapl.campoverde.mt.leg.br/sessao/514/resumo", termos:["quadra","esporte","esportivo","parque"]},
    {area:"Zona rural", titulo:"Acompanhar manutenção de estradas vicinais", base:"Indicação 440/2026 trata de patrolamento na Santo Antônio da Fartura.", acao:"Pedir relação de trechos atendidos, calendário de manutenção e situação das máquinas.", instrumento:"Requerimento e acompanhamento da indicação", fonte:"https://sapl.campoverde.mt.leg.br/sessao/514/resumo", termos:["estrada vicinal","agricultura familiar","zona rural"]},
    {area:"Assistência social", titulo:"Acompanhar apoio à APAE", base:"Indicação 448/2026 sugere destinação de recursos à APAE.", acao:"Solicitar informações sobre demandas, disponibilidade financeira e instrumento adequado.", instrumento:"Requerimento e fiscalização", fonte:"https://sapl.campoverde.mt.leg.br/materia/7727", termos:["apae","assistencia social","deficiencia"]}
  ];
  const esc=s=>String(s??"").replace(/[&<>"']/g,x=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[x]));
  const norm=s=>String(s??"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();
  const resumo=s=>String(s??"").replace(/\s+/g," ").trim();
  const date=s=>{if(!s)return "não informada";const d=new Date(s);return isNaN(d)?"não informada":d.toLocaleDateString("pt-BR");};
  async function carregar() {
    const files=[["Estadual","dados/convenios-estaduais.json"],["Municipal","dados/convenios-municipais.json"],["Federal","dados/propostas-federais.json"]];
    return Promise.all(files.map(async ([nome,url])=>{try{const r=await fetch("./"+url,{cache:"no-cache"});if(!r.ok)throw Error();const d=await r.json();const regs=nome==="Federal"?(d.fontes||[]).flatMap(f=>(f.registros||[]).map(x=>({...x,_fonte:f.fonte}))):(d.registros||[]);return {nome,data:d.consultado_em,registros:regs};}catch{return {nome,erro:true,registros:[]};}}));
  }
  function relacionar(ideia,bases) {
    let matches=[];
    for(const b of bases) for(const r of b.registros){
      const obj=r.conv_objeto||r.objeto||r.objeto_proposta||"";
      if(!obj)continue;
      const n=norm(obj), keys=ideia.termos.filter(t=>n.includes(norm(t)));
      if(!keys.length)continue;
      let url=b.nome==="Estadual"&&r.conv_id?"https://transp.sigcon.seplan.mt.gov.br/index_.php?serv=convenio%2Fplano_trabalho_prop&operacao=Exibir&grupo=resumo&conv_id="+encodeURIComponent(r.conv_id):b.nome==="Municipal"?r.fonte:r._fonte;
      if(!/^https:\/\//.test(url||""))url="";
      matches.push({base:b.nome,data:b.data,objeto:resumo(obj),numero:r.conv_numero||r.numero||r.nr_proposta||"sem número informado",situacao:r.sit_proposta||"consultar fonte",valor:r.valor_total||r.vl_global_prop||"",url});
    }
    return matches.slice(0,5);
  }

  const areasRadar=[
    {nome:"Saúde",termos:["saude","ubs","hospital","exame","mamografia","upa","medicament"],acao:"Solicitar dados atuais, tempo de atendimento e providências previstas à Secretaria de Saúde."},
    {nome:"Educação",termos:["educacao","escola","escolar","creche","ensino","aluno"],acao:"Solicitar diagnóstico da rede, responsáveis pela ação e cronograma de acompanhamento."},
    {nome:"Infraestrutura",termos:["drenagem","paviment","iluminacao","enchente","alagamento","calcada","asfalto"],acao:"Solicitar vistoria, projeto, orçamento e previsão de execução ao órgão responsável."},
    {nome:"Esporte e lazer",termos:["esporte","esportivo","quadra","parque","praca","lazer"],acao:"Pedir levantamento das condições dos espaços, prioridades, custos e cronograma de manutenção."},
    {nome:"Segurança e trânsito",termos:["seguranca","polici","transito","rodovia","monitoramento","redutor"],acao:"Solicitar diagnóstico e articulação com os órgãos responsáveis pela segurança e pela via."},
    {nome:"Moradia",termos:["moradia","habitac","fundiaria","reurb"],acao:"Pedir informações sobre beneficiários, etapas, critérios e previsão de atendimento."},
    {nome:"Acessibilidade e inclusão",termos:["acessibilidade","deficiencia","acessivel","rampa"],acao:"Solicitar levantamento das barreiras, projeto de adequação e prazo de atendimento."},
    {nome:"Zona rural",termos:["vicinal","fartura","agrovila","agricultura familiar","zona rural"],acao:"Solicitar calendário de serviços, trechos prioritários e responsáveis pelo atendimento."},
    {nome:"Assistência social",termos:["assistencia social","apae","situacao de rua","acolhimento"],acao:"Pedir diagnóstico dos serviços existentes, capacidade de atendimento e necessidade de apoio."}
  ];
  function classificar(txt){const t=norm(txt);return areasRadar.find(a=>a.termos.some(k=>t.includes(k)))||{nome:"Outros temas",termos:[],acao:"Solicitar informações sobre a situação atual, responsável e próximos passos."};}
  async function carregarRadar(){
    try{
      const r=await fetch("./dados/sessoes-sapl.json",{cache:"no-cache"});if(!r.ok)throw Error();
      const d=await r.json();if(!Array.isArray(d.sessoes))throw Error();
      const vistos=new Set(),itens=[];
      for(const s of d.sessoes){
        if(!Number.isInteger(s.id)||!/^\\d{4}-\\d{2}-\\d{2}$/.test(s.data||""))continue;
        for(const m of (Array.isArray(s.materias)?s.materias:[])){
          if(typeof m.titulo!=="string"||typeof m.ementa!=="string"||!m.ementa.trim())continue;
          const chave=norm(m.titulo).replace(/\\s+/g," ").trim();if(vistos.has(chave))continue;vistos.add(chave);
          const a=classificar(m.titulo+" "+m.ementa);
          itens.push({area:a.nome,termos:a.termos,titulo:m.titulo,ementa:m.ementa,acao:a.acao,data:s.data,id:s.id,consulta:s.materias_consultado_em||d.consultado_em,status:s.materias_status||"nao_informado"});
        }
      }
      itens.sort((a,b)=>b.data.localeCompare(a.data));
      return {itens,consulta:d.consultado_em,sessoes:d.sessoes};
    }catch{return {erro:true,itens:[]};}
  }
  function diaLocal(s){const p=String(s||"").split("-");return p.length===3?p.reverse().join("/"):s;}
  function radarHtml(r,bases){
    if(r.erro)return '<p class="vv-alerta">Base das sessões indisponível. Não foi possível verificar novas matérias agora.</p>';
    if(!r.itens.length)return '<p class="vv-alerta">Ainda não há matérias disponíveis na base das sessões. Última coleta de sessões: '+esc(date(r.consulta))+'.</p>';
    let info=r.sessoes.map(s=>{let st=s.materias_status==="amostra_parcial"?"amostra parcial":s.materias_status==="ultima_consulta_falhou"?"última tentativa falhou":"consulte a fonte";return diaLocal(s.data)+": "+st;}).join(" • ");
    return '<p class="vv-alerta"><strong>Radar de matérias:</strong> '+esc(info)+'. A data da coleta das sessões é '+esc(date(r.consulta))+'. Nem todo o conteúdo de todas as pautas está disponível; cada item abaixo é matéria já apresentada, não comprova execução.</p>'+r.itens.slice(0,30).map(x=>{
      const ideia={termos:x.termos};const rel=relacionar(ideia,bases).slice(0,3);
      const idade=(Date.now()-Date.parse(x.data+"T12:00:00-04:00"))/86400000;
      const marca=idade>=0&&idade<=14?"Recente — matéria já apresentada":"Matéria já apresentada — acompanhar";
      return '<details class="vv-item"><summary>🆕 '+esc(x.area)+' · '+esc(x.titulo)+' · '+esc(diaLocal(x.data))+'</summary><div><p class="vv-tag">'+esc(marca)+' · análise automática por palavras; confirmar classificação</p><p><strong>O que consta:</strong> '+esc(x.ementa)+'</p><p><strong>Sugestão de acompanhamento:</strong> '+esc(x.acao)+'</p><p><strong>Instrumento sugerido:</strong> requerimento de informações ou fiscalização, conforme análise do gabinete.</p><p><strong>Dados da matéria:</strong> '+esc(x.status==="amostra_parcial"?"amostra parcial":x.status==="ultima_consulta_falhou"?"última tentativa falhou; dados anteriores preservados":"consultar documento oficial")+' · verificação '+esc(date(x.consulta))+'</p><p><a target="_blank" rel="noopener noreferrer" href="https://sapl.campoverde.mt.leg.br/sessao/'+encodeURIComponent(x.id)+'/ordemdia">Fonte oficial: ordem do dia da sessão ↗</a></p><p class="vv-rel"><strong>Registros possivelmente relacionados por assunto</strong> — sem comprovação de vínculo ou recursos disponíveis:</p>'+(rel.length?'<ul>'+rel.map(y=>'<li>'+esc(y.base)+' · '+esc(y.numero)+' — '+esc(y.objeto.slice(0,200))+(y.objeto.length>200?'…':'')+(y.url?' · <a href="'+esc(y.url)+'" target="_blank" rel="noopener noreferrer">Fonte ↗</a>':'')+'</li>').join("")+'</ul>':'<p>Não foi localizada correspondência nas bases consultadas; isso não prova inexistência de registros.</p>')+'</div></details>';
    }).join("");
  }
  function montar() {
    if(document.getElementById("vereador-virtual-card"))return;
    const style=document.createElement("style");style.textContent="#vereador-virtual-card{position:fixed;left:14px;bottom:18px;z-index:99990;border:2px solid white;border-radius:16px;padding:12px 16px;background:#075e4c;color:white;font-weight:900;box-shadow:0 5px 18px #0004;cursor:pointer}#vv-modal{position:fixed;inset:0;z-index:9999999;background:#102a2bbd;display:flex;justify-content:center;align-items:center;padding:12px;font-family:Nunito,Arial,sans-serif;color:#18302e}#vv-box{position:relative;background:#f6fbf8;border-radius:20px;padding:22px;width:min(800px,100%);max-height:92vh;overflow:auto;box-shadow:0 20px 60px #0006}#vv-box h2{margin:0 44px 8px 0;color:#075e4c}#vv-box p{line-height:1.5}#vv-fechar{position:absolute;right:14px;top:12px;border:0;border-radius:50%;background:#075e4c;color:white;font-size:24px;width:36px;height:36px;cursor:pointer}#vv-filtro{width:100%;padding:12px;border:2px solid #98bfaf;border-radius:10px;background:white;font-size:16px}.vv-alerta{background:#fff5da;border-left:5px solid #d99104;padding:10px;border-radius:8px}.vv-item{background:white;border:1px solid #bddbd0;border-radius:14px;margin:12px 0;overflow:hidden}.vv-item summary{padding:14px;background:#e7f5ef;cursor:pointer;font-weight:900;color:#075e4c}.vv-item div{padding:0 15px 14px}.vv-item a{color:#075cb0;overflow-wrap:anywhere}.vv-tag{font-size:12px;font-weight:800;color:#6d4c09}.vv-rel{border-top:1px solid #ddd;padding-top:8px}.vv-acao{font-weight:800}@media(max-width:550px){#vereador-virtual-card{left:10px;bottom:12px;font-size:12px;max-width:145px}#vv-box{padding:16px}}";
    document.head.appendChild(style);
    const botao=document.createElement("button");botao.id="vereador-virtual-card";botao.type="button";botao.textContent="🕵️ Vereador Virtual";
    botao.addEventListener("click",abrir);document.body.appendChild(botao);
  }
  async function abrir() {
    if(document.getElementById("vv-modal"))return;
    const overlay=document.createElement("div");overlay.id="vv-modal";
    overlay.innerHTML='<section id="vv-box" role="dialog" aria-modal="true" aria-labelledby="vv-titulo"><button id="vv-fechar" aria-label="Fechar">×</button><h2 id="vv-titulo">🕵️ Vereador Virtual</h2><p>Sugestões para acompanhar demandas de Campo Verde e apoiar o trabalho dos vereadores.</p><p class="vv-alerta"><strong>Como funciona:</strong> radar automático de matérias da Câmara e sugestões preparadas, com comparação por palavras. Ainda não possui IA generativa conectada. As relações encontradas precisam de conferência e não comprovam recursos disponíveis.</p><h3>📡 Radar de novas matérias e acompanhamentos</h3><div id="vv-radar">Consultando matérias da Câmara…</div><h3>📌 Sugestões por área</h3><label for="vv-filtro"><strong>Escolha uma área</strong></label><select id="vv-filtro"><option value="">Todas as áreas</option>'+ideias.map(x=>'<option>'+esc(x.area)+'</option>').join("")+'</select><p id="vv-dados">Carregando bases do BRF…</p><div id="vv-lista"></div><p class="vv-alerta">Sugestões para análise humana. Confira possíveis duplicidades, competência, iniciativa, custos, situação atual e parecer jurídico. Nenhum registro representa recurso garantido ou aprovação de projeto.</p></section>';
    document.body.appendChild(overlay);const close=()=>overlay.remove();overlay.querySelector("#vv-fechar").onclick=close;overlay.onclick=e=>{if(e.target===overlay)close()};overlay.querySelector("#vv-fechar").focus();
    const [bases,radar]=await Promise.all([carregar(),carregarRadar()]);if(!overlay.isConnected)return; overlay.querySelector('#vv-radar').innerHTML=radarHtml(radar,bases);
    overlay.querySelector("#vv-dados").textContent=bases.map(b=>b.erro?b.nome+": base indisponível":b.nome+": base consultada em "+date(b.data)).join(" • ");
    const draw=()=>{const filter=overlay.querySelector("#vv-filtro").value;overlay.querySelector("#vv-lista").innerHTML=ideias.filter(i=>!filter||i.area===filter).map(i=>{const rel=relacionar(i,bases);return '<details class="vv-item"><summary>'+esc(i.area)+' — '+esc(i.titulo)+'</summary><div><p><strong>Referência local:</strong> '+esc(i.base)+'</p><p><strong>Sugestão prática:</strong> '+esc(i.acao)+'</p><p><strong>Caminho possível:</strong> '+esc(i.instrumento)+'</p><p class="vv-tag">Status: sugestão de acompanhamento; não é projeto novo nem comprovação de obra ou pagamento.</p><p><a href="'+esc(i.fonte)+'" target="_blank" rel="noopener noreferrer">Ver referência oficial da Câmara ↗</a></p><p class="vv-rel"><strong>Registros possivelmente relacionados nas bases do BRF</strong><br><small>Correspondência por assunto; confira finalidade, beneficiário, situação e datas.</small></p>'+(rel.length?'<ul>'+rel.map(r=>'<li><strong>'+esc(r.base)+' · '+esc(r.numero)+'</strong> — '+esc(r.objeto.slice(0,240))+(r.objeto.length>240?'…':'')+'<br>Situação: '+esc(r.situacao)+' · Valor registrado: '+esc(r.valor||"não informado")+(r.url?' · <a href="'+esc(r.url)+'" target="_blank" rel="noopener noreferrer">Fonte ↗</a>':'')+'</li>').join("")+'</ul>':'<p>Nenhuma correspondência encontrada nas bases consultadas. Isso não comprova inexistência de outras propostas ou recursos.</p>')+'</div></details>';}).join("");};
    overlay.querySelector("#vv-filtro").addEventListener("change",draw);draw();
  }
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",montar);else montar();
})();