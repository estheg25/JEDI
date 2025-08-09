// Função para animar elementos ao rolar
function animarAoRolar() {
    document.querySelectorAll('.fade').forEach(elemento => {
        const posicao = elemento.getBoundingClientRect().top;
        const alturaTela = window.innerHeight;

        if (posicao < alturaTela - 100) {
            elemento.classList.add('show');
        }
    });
}

window.addEventListener('scroll', animarAoRolar);
window.addEventListener('load', animarAoRolar);