const lampadaDadica = document.querySelector(".lampada")
const dica2 = document.getElementById('textoDica')
const botaopronto = document.getElementById('pronto')

let contador = 0;

// fazer dica sumir e aparecer:


//fazer lampada brilhar
function brilhar() {
    lampadaDadica.classList.add("brilhar")
}

function pararBrilhar() {
    lampadaDadica.classList.remove("brilhar")
}

lampadaDadica.addEventListener('mouseleave', pararBrilhar)
lampadaDadica.addEventListener('mouseover', brilhar)



