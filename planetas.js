const planetas = {
    bracca: {
        nome: "Bracca",
        desc: "Um planeta de sucata onde imensas naves da República são desmontadas. É onde Cal Kestis se esconde no início do jogo.",
        img: "https://i.pinimg.com/1200x/6a/3e/6e/6a3e6ea1a297b6147b522e8e957bc523.jpg"
    },
    bogano: {
        nome: "Bogano",
        desc: "Um mundo misterioso e isolado, lar de segredos antigos e do cofre dos Zeffo.",
        img: "https://i.pinimg.com/1200x/16/d2/d7/16d2d702298d7daca48b308a664b6391.jpg"
    },
    zeffo: {
        nome: "Zeffo",
        desc: "Planeta natal da civilização Zeffo, repleto de tumbas antigas e ruínas impressionantes.",
        img: "https://i.pinimg.com/1200x/8a/f5/d1/8af5d18687aee72eef4d0cabac535317.jpg"
    },
    dathomir: {
        nome: "Dathomir",
        desc: "Um planeta sombrio e perigoso, lar das Irmãs da Noite e de criaturas hostis.",
        img: "https://i.pinimg.com/1200x/c0/21/f3/c021f309c3e0beb62c812d826938e477.jpg"
    },
    kashyyyk: {
        nome: "Kashyyyk",
        desc: "Planeta coberto por florestas gigantes, lar dos Wookiees, incluindo o famoso Chewbacca.",
        img: "https://i.pinimg.com/1200x/2b/0c/7f/2b0c7f2b2cbcacc02924c761d00c77fb.jpg"
    }
};

function mostrarPlaneta(chave) {
    document.getElementById("planeta-nome").textContent = planetas[chave].nome;
    document.getElementById("planeta-desc").textContent = planetas[chave].desc;
    document.getElementById("planeta-img").src = planetas[chave].img;
}