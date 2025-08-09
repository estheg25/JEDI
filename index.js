// Efeito de digitação no título
const titulo = "Star Wars Jedi: Fallen Order";
let i = 0;

function digitarTitulo() {
    if (i < titulo.length) {
        document.getElementById("titulo").innerHTML += titulo.charAt(i);
        i++;
        setTimeout(digitarTitulo, 100);
    }
}
digitarTitulo();