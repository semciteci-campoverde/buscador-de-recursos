/* Encaminha cada vereador para um painel HTML independente. */
(()=> {
  const slug=new URLSearchParams(location.search).get("vereador");
  if(slug) location.replace("./vereador.html#"+encodeURIComponent(slug));
})();