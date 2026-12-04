function carregarComponente(idElemento, caminhoArquivo) {
  fetch(caminhoArquivo)
    .then(resposta => {
      if (!resposta.ok) {
        throw new Error(`Erro ao carregar ${caminhoArquivo}`);
      }
      return resposta.text();
    })
    .then(html => {
      document.getElementById(idElemento).innerHTML = html;
    })
    .catch(erro => console.error(erro));
}

// Carrega o header e o footer assim que a página abrir
document.addEventListener("DOMContentLoaded", () => {
  carregarComponente("header-container", "assets/components/header.html");
  carregarComponente("footer-container", "assets/components/footer.html");
});