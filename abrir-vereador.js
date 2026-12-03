/* Encaminha o painel individual para uma página independente e estável. */
(()=> {
  const slug=new URLSearchParams(location.search).get("vereador");
  if(slug) location.replace("./vereador.html?vereador="+encodeURIComponent(slug));
})();