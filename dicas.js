const botoes = document.querySelectorAll(".toggle-btn");

botoes.forEach(botao => {
  botao.addEventListener("click", () => {
    const conteudo = botao.nextElementSibling;
    conteudo.classList.toggle("show");
  });
});