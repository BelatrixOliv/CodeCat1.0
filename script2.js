const botao = document.querySelector('#bot')
const botao2 = document.querySelector('#bot2')
const dial = document.querySelector('#dialogo')
const fechar = document.querySelector('#fech')
const vitoriasP = document.querySelector('.paragrafoVit')
const creditos = document.querySelector('.paragrafoCredis')
const telavit = document.querySelector('.telavit')
const butsa = document.querySelector('.sair')
let vitfa = document.querySelector('.vitfa')
let vitme = document.querySelector('.vitme')
let vitdi = document.querySelector('.vitdi')
let tempfa = document.querySelector('.tempfa')
let tempme = document.querySelector('.tempme')
let tempdi = document.querySelector('.tempdi')  
const butvi = document.querySelector('.vitorias')
let vitoriasfa = Number(sessionStorage.getItem("vitoriasfa")) || 0;
let vitoriasme = Number(sessionStorage.getItem("vitoriasme")) || 0;
let vitoriasdi = Number(sessionStorage.getItem("vitoriasdi")) || 0;
let minutosfa = Number(sessionStorage.getItem("minutosfa")) || 0;
let segundofa = Number(sessionStorage.getItem("segundofa")) || 0;
let minutosmaiorfa = 0;
let segundomaiorfa = 0;
let minutosme = Number(sessionStorage.getItem("minutosme")) || 0;
let segundome = Number(sessionStorage.getItem("segundome")) || 0;
let minutosmaiorme = 0;
let segundomaiorme = 0;
let minutosdi = Number(sessionStorage.getItem("minutosdi")) || 0;
let segundodi = Number(sessionStorage.getItem("segundodi")) || 0;
let minutosmaiordi = 0;
let segundomaiordi = 0;

if(minutosfa >= minutosmaiorfa){
    minutosmaiorfa = minutosfa
}
if(minutosfa == minutosmaiorfa){
    if(segundofa >= segundomaiorfa){
        segundomaiorfa = segundofa
    }
}

if(minutosme >= minutosmaiorme){
    minutosmaiorme = minutosme
}
if(minutosme == minutosmaiorme){
    if(segundome >= segundomaiorme){
        segundomaiorme = segundome
    }
}

if(minutosdi >= minutosmaiordi){
    minutosmaiordi = minutosdi
}
if(minutosdi == minutosmaiordi){
    if(segundodi >= segundomaiordi){
        segundomaiordi = segundodi
    }
}

console.log(vitoriasP)


function executar() { 
    dial.showModal() 
}
function fechou() { 
    console.log(dial )
    dial.close() 
}

function aparacer(evento) {
    if (evento.target.classList.contains("vit")) {
        vitoriasP.style.opacity = "1" 
    } else if (evento.target.classList.contains("cre")){
        creditos.style.opacity = "1" 
    }

}

function sumir(evento) {
     if (evento.target.classList.contains("vit")) {
        vitoriasP.style.opacity = "0" 
    } else if (evento.target.classList.contains("cre")){
        creditos.style.opacity = "0" 
    }
}


botao.addEventListener('mouseleave', sumir)
botao.addEventListener('mouseover', aparacer)

botao2.addEventListener('mouseleave', sumir)
botao2.addEventListener('mouseover', aparacer)

fechar.addEventListener('click', fechou)
botao.addEventListener('click', executar)

butvi.addEventListener('click', abrir)
butsa.addEventListener('click', sair)

function abrir(){
    telavit.showModal()
    vitfa.innerText = "Fácil: "+vitoriasfa
    vitme.innerText = "Médio: "+vitoriasme
    vitdi.innerText = "Difícil: "+vitoriasdi
    
    tempfa.innerText = "Melhor tempo: "+minutosmaiorfa+"min e "+segundomaiorfa+"s"
    tempme.innerText = "Melhor tempo: "+minutosmaiorme+"min e "+segundomaiorme+"s"
    tempdi.innerText = "Melhor tempo: "+minutosmaiordi+"min e "+segundomaiordi+"s"
}
function sair(){
    telavit.close()
}