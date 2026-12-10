(() => {
'use strict';
const registros=[
['2022','Alaene Francisca Fernandes Costa','Dr. Wallace Fernando Gomes Leão'],['2022','Alaene Francisca Fernandes Costa','Geraldo Ebert'],['2022','Alaene Francisca Fernandes Costa','Dr.ª Melissa Lindorfer'],
['2022','Cleberson Rodrigues G. de Oliveira','Rafaela Dagonni Gasparelli Mata'],['2022','Cleberson Rodrigues G. de Oliveira','Gladir Tomazelli'],['2022','Cleberson Rodrigues G. de Oliveira','Rogger Batista de Moura'],
['2022','Denival Francisco de Paula','Ilda Cocco'],['2022','Denival Francisco de Paula','Eva Cilene Pereira'],['2022','Denival Francisco de Paula','Decio Carolindo de Souza'],
['2022','Fabio Alves dos Santos','Ivan Cesar dos Santos'],['2022','Fabio Alves dos Santos','Andrea Luciane Albano Nunes'],['2022','Fabio Alves dos Santos','Marcos Jose de Souza'],
['2022','Francisco Silvio Pereira Cruz','Altair Timoteo Araujo'],['2022','Francisco Silvio Pereira Cruz','Ilvani da Silva Araujo'],['2022','Francisco Silvio Pereira Cruz','Lori Maria Butzen'],
['2022','Gregório Dourado Filho','Ijailda Morais de Lima'],['2022','Gregório Dourado Filho','Suely Evaristo Temistocles'],['2022','Gregório Dourado Filho','Laudir Alberto Duranti'],
['2022','Juscelino Neves de Souza','Marineis Dourado de Caires'],['2022','Juscelino Neves de Souza','Jovecino Ozebre Garcia'],['2022','Juscelino Neves de Souza','Cicero Alves dos Santos'],
['2022','Maria Janaina S. Guilherme','Edna Queiroz da Silva'],['2022','Maria Janaina S. Guilherme','Alexandre Lopes de Oliveira'],['2022','Maria Janaina S. Guilherme','Claudivaldo Lucio da Paz'],
['2022','Miguel de Paula Oliveira','Adelina de Siqueira Borges'],['2022','Miguel de Paula Oliveira','Maria Salete Bertoncello'],['2022','Miguel de Paula Oliveira','Godson Porto'],
['2022','Paulo Rodrigues Galvão','Osvaldo Maciel de Lima'],['2022','Paulo Rodrigues Galvão','Pastor Nivaldo Jose dos Santos'],['2022','Paulo Rodrigues Galvão','Cesario Pedro Pinto'],
['2022','Socorro dos Santos Souza','Aparecida Maria Borges Bezerra (Tetê Bezerra)'],['2022','Socorro dos Santos Souza','Edmilson Yorio Otake'],['2022','Socorro dos Santos Souza','Lélia Marlene Coty'],
['2022','Valerindo Martins Sampaio','Sgt PM Ref Deusdete Pereira Gardez'],['2022','Valerindo Martins Sampaio','Augusto Schwanke Angeli'],['2022','Valerindo Martins Sampaio','Euripedes Roberto Honorio'],
['2022','Câmara Municipal','Ten Cel PM Anderson Luiz da Silva'],['2022','Câmara Municipal','Maurytania Celeste Brito dos Santos Bauermeister'],['2022','Câmara Municipal','Eduardo de Oliveira (Fumaça)'],
['2023','Alaene Francisca Fernandes Costa','Liliane Citeli Cherubim'],['2023','Alaene Francisca Fernandes Costa','Paulo Rogerio Dines Roque'],
['2023','Cleberson Rodrigues G. de Oliveira','Paulo Cesar de Barros'],['2023','Cleberson Rodrigues G. de Oliveira','José Ferreira da Cruz Neto'],
['2023','Denival Francisco de Paula','João José de Souza'],['2023','Denival Francisco de Paula','José Waldir Ferreira Graia'],
['2023','Elton Antonio Schabbach','José Carlos Dolphine'],['2023','Elton Antonio Schabbach','Luiz Nelson Lehnen'],
['2023','Fabio Alves dos Santos','Maria Gomes da Silva'],['2023','Fabio Alves dos Santos','Wagner Tres'],
['2023','Francisco Silvio Pereira Cruz','Elismair Borges de Souza'],['2023','Francisco Silvio Pereira Cruz','Walmir Osmar da Silveira'],
['2023','Gregório Dourado Filho','Ercila Campos Fernandes'],['2023','Gregório Dourado Filho','Aniceto Angelico de Araujo'],
['2023','Juscelino Neves de Souza','Fatima de Souza Campos Varella'],['2023','Juscelino Neves de Souza','Neuton Marques dos Santos'],
['2023','Maria Janaina S. Guilherme','Gediel Candido da Silva'],['2023','Maria Janaina S. Guilherme','Francisca das Chagas Damaceno'],
['2023','Miguel de Paula Oliveira','José Martins de Siqueira'],['2023','Miguel de Paula Oliveira','Noemia Alves Farias Pereira'],
['2023','Neison Costa Lima','Eleondes Severo dos Santos'],['2023','Neison Costa Lima','Helio Afonso Meinke'],
['2023','Paulo Rodrigues Galvão','Antonio Carlos Pesso'],['2023','Paulo Rodrigues Galvão','Olivede de Alcântara Ludwig'],
['2023','Socorro dos Santos Souza','Maria Ivone de Souza Pena'],['2023','Socorro dos Santos Souza','Ivone Teresinha Cazarin'],
['2023','Câmara Municipal','Wilson Pereira dos Santos (Deputado Wilson Santos)'],['2023','Câmara Municipal','Alberto Machado (Beto Dois a Um)'],['2023','Câmara Municipal','Elci Gampert Auler (Elci da Farmácia)'],
['2024','Alaene Francisca Fernandes Costa','Dinazir Antonio da Silva'],['2024','Alaene Francisca Fernandes Costa','Euclides Magri'],
['2024','Cleberson Rodrigues G. de Oliveira','Alexandre Panosso'],['2024','Cleberson Rodrigues G. de Oliveira','Wagner Aparecido Madalena'],
['2024','Denival Francisco de Paula','Marcos Aurelio Liberali'],['2024','Denival Francisco de Paula','Juraci José Vastos'],
['2024','Elton Antonio Schabbach','Rubens Tonsis'],['2024','Elton Antonio Schabbach','Claudemiro Ferreira Pinto'],
['2024','Fabio Alves dos Santos','Paulo Sergio Schmidt Donini'],['2024','Fabio Alves dos Santos','Laerte Geraldino Borges'],
['2024','Francisco Silvio Pereira Cruz','Rosa Elena Barbieri'],['2024','Francisco Silvio Pereira Cruz','Onodete Souza Gomes'],
['2024','Gregório Dourado Filho','Maria da Guia Costa'],['2024','Gregório Dourado Filho','Nilo João Groth'],
['2024','Juscelino Neves de Souza','Donizete Bezerra de Araujo'],['2024','Juscelino Neves de Souza','João Batista Franco Borges'],
['2024','Maria Janaina S. Guilherme','Maria José Bispo Pacheco'],['2024','Maria Janaina S. Guilherme','Ricardo Soave'],
['2024','Miguel de Paula Oliveira','Marcélio Dias Nascimento'],['2024','Miguel de Paula Oliveira','Marquinho Marceliano Rodrigues'],
['2024','Neison Costa Lima','José Paulo Nardelli'],['2024','Neison Costa Lima','Vera Lúcia Borges'],
['2024','Paulo Rodrigues Galvão','Josias Antônio Ribeiro'],['2024','Paulo Rodrigues Galvão','Cícero Alves da Silva Junior'],
['2024','Socorro dos Santos Souza','Valtair Jose Vesz'],['2024','Socorro dos Santos Souza','Lidiomar Gonçalves dos Santos (Padre Lidiomar)'],
['2024','Câmara Municipal','Fabiano Costa Teruel'],['2024','Câmara Municipal','Severino Torman Scalcon'],['2024','Câmara Municipal','Gilberto Gomes de Figueiredo'],
['2025','Clênio José dos Reis','Zenaide Alves Santana Guimarães'],['2025','Clênio José dos Reis','Dilma Martins Schroeter'],
['2025','Fabiano Costa Teruel','Janete Caires Medeiros Maria'],['2025','Fabiano Costa Teruel','Anderson Buch'],
['2025','Fábio Alves dos Santos','Mario Roney de Jesus Sousa'],['2025','Fábio Alves dos Santos','Leonardo Ribeiro Albuquerque'],
['2025','Francisco Silvio Pereira Cruz','Dulcenea Aparecida Bisco Panice'],['2025','Francisco Silvio Pereira Cruz','Erika Maryama Saleh'],
['2025','Gediel Candido da Silva','Jamili Sandrini Gabardo'],['2025','Gediel Candido da Silva','Marcos Guimaraes da Silva'],
['2025','João Narciso Gomes','Rosilene Lopes'],['2025','João Narciso Gomes','Pedro Henrique Soares de Oliveira'],
['2025','José Antonio de Lima','Delson Cechini Evangelista'],['2025','José Antonio de Lima','Alexsandro Laurindo'],
['2025','José Humberto dos Santos','Bruno Henrique Zucon dos Santos'],['2025','José Humberto dos Santos','Ednaldo Mendes Gonçalves'],
['2025','Maria Janaina Santos Guilherme','Rozeli Francelino da Silva'],['2025','Maria Janaina Santos Guilherme','Maria da Conceição Ramos'],
['2025','Miguel de Paula Oliveira','Nilcin Ferreira de Souza'],['2025','Miguel de Paula Oliveira','Roberto Rocha'],
['2025','Paulo Rodrigues Galvão','Roberto Mastro Pietro'],['2025','Paulo Rodrigues Galvão','Odilon de Brito Filho'],
['2025','Rosangela Aparecida Correia','Magno Ronnis Evangelista da Silva'],['2025','Rosangela Aparecida Correia','Candido Loureiro de Lima'],
['2025','Socorro dos Santos Souza','Mercedes Tonel Morari'],['2025','Socorro dos Santos Souza','Everaldo Gonçalves de Oliveira'],
['2025','Câmara Municipal','Marcelo de Oliveira e Silva (Marcelo Padeiro)'],['2025','Câmara Municipal','João José de Matos (Deputado Dr. João)'],['2025','Câmara Municipal','Luiz Americo Rodrigues'],
['2026','Clênio José dos Reis','Élida Dorvalina Rodrigues Barbosa'],['2026','Clênio José dos Reis','Geraldo Jose Alcantara'],
['2026','Fabiano Costa Teruel','Roberto Paulo Garavaso'],['2026','Fabiano Costa Teruel','Angela de Fatima Xavier Pupo'],
['2026','Fábio Alves dos Santos','Everton Junior Pereira'],['2026','Fábio Alves dos Santos','Rafael de Souza Silva'],
['2026','Francisco Silvio Pereira Cruz','Dileta Maria Denti'],['2026','Francisco Silvio Pereira Cruz','Elizabete Terezinha Montagner Souza'],
['2026','Gediel Candido da Silva','Paulo Inacio da Silva'],['2026','Gediel Candido da Silva','Analice Xavier Pereira Loyola'],
['2026','João Narciso Gomes','Michel do Nascimento Miranda'],['2026','João Narciso Gomes','Janete Scainc'],
['2026','José Antonio de Lima','Jarbas Maccari'],['2026','José Antonio de Lima','Pedro Paulo de Oliveira Carvalho'],
['2026','José Humberto dos Santos','Joabe Almeida Macêdo'],['2026','José Humberto dos Santos','Gilvan Souza Gomes'],
['2026','Maria Janaina Santos Guilherme','Lazaro Alves de Freitas'],['2026','Maria Janaina Santos Guilherme','Marcos Antonio Rodrigues de Sousa'],
['2026','Miguel de Paula Oliveira','Leandro Augusto Felippos Teodoro'],['2026','Miguel de Paula Oliveira','Wanderley May'],
['2026','Paulo Rodrigues Galvão','Dorivaldo Aparecido Dias'],['2026','Paulo Rodrigues Galvão','Adair Gilsandro Hanzen'],
['2026','Rosangela Aparecida Correia de Souza','Max Joel Russi'],['2026','Rosangela Aparecida Correia de Souza','Divino Donizete da Cunha'],
['2026','Socorro dos Santos Souza','Padre Neriton Patrick do Espirito Santo'],['2026','Socorro dos Santos Souza','Josiely de Oliveira Corrêa'],
['2026','Mesa Diretora','Alan Resende Porto'],['2026','Mesa Diretora','Jeracir Laurindo']
];
const esc=v=>String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function render(lista){return lista.map(r=>'<tr><td>'+esc(r[2])+'</td><td>'+esc(r[1])+'</td><td>'+r[0]+'</td></tr>').join('')||'<tr><td colspan="3">Nenhum nome encontrado.</td></tr>'}
function abrir(){
 if(document.getElementById('brf-cidadao-direto'))return;
 const m=document.createElement('div');m.id='brf-cidadao-direto';
 m.innerHTML='<section><button class="x" aria-label="Fechar">×</button><h2>🏅 Cidadãos Campo-Verdenses agraciados</h2><p><b>'+registros.length+' registros com indicação identificada</b> nos textos oficiais de 2022, 2023, 2024, 2025 e 2026. Pesquise pelo nome da pessoa ou por quem indicou.</p><input id="brf-busca-cidadao" placeholder="Pesquisar pessoa ou vereador indicador"><div class="brf-cidadao-tabela"><table><thead><tr><th>Agraciado(a)</th><th>Indicado por</th><th>Ano</th></tr></thead><tbody></tbody></table></div><p class="fonte"><b>Fontes:</b> <a target="_blank" rel="noopener" href="https://sapl.campoverde.mt.leg.br/media/sapl/public/materialegislativa/2022/4657/proj._decreto_01.2022_cid..pdf">Projeto de Decreto Legislativo 001/2022 ↗</a> · <a target="_blank" rel="noopener" href="https://sapl.campoverde.mt.leg.br/norma/4628">Decreto Legislativo 128/2023 ↗</a> · <a target="_blank" rel="noopener" href="https://sapl.campoverde.mt.leg.br/norma/4853">Decreto Legislativo 131/2024 ↗</a> · <a target="_blank" rel="noopener" href="https://sapl.campoverde.mt.leg.br/media/sapl/public/materialegislativa/2025/6584/projeto_de_decreto_legislativo_no_01.2025.pdf">Projeto de Decreto Legislativo 01/2025 ↗</a> · <a target="_blank" rel="noopener" href="https://sapl.campoverde.mt.leg.br/media/sapl/public/materialegislativa/2026/7355/projeto_de_decreto_legislativo_no_01.2026.pdf">Projeto de Decreto Legislativo 01/2026 ↗</a></p><p class="aviso">A lista é parcial por ano: só inclui nomes extraídos integralmente dos cinco textos oficiais acima. Outros anos serão inseridos após conferência do decreto e da indicação.</p></section>';
 document.body.appendChild(m);
 const corpo=m.querySelector('tbody'),busca=m.querySelector('#brf-busca-cidadao');
 const atualizar=()=>{const q=busca.value.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();corpo.innerHTML=render(registros.filter(r=>r.join(' ').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().includes(q)))};
 atualizar();busca.oninput=atualizar;m.querySelector('.x').onclick=()=>m.remove();m.onclick=e=>{if(e.target===m)m.remove()};
}
function montar(){if(document.getElementById('brf-cidadao-flutuante'))return;const b=document.createElement('button');b.id='brf-cidadao-flutuante';b.type='button';b.innerHTML='🏅 <span>Títulos de Cidadão<br><b>Campo-Verdense</b></span>';b.onclick=abrir;document.body.appendChild(b)}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',montar,{once:true});else montar();setTimeout(montar,800);
})();