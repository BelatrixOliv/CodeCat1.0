// Seleção de dificuldade: clique duas vezes na opção desejada.
const facil = document.querySelector('.facil');
const medio = document.querySelector('.medio');
const dificil = document.querySelector('.dificil');
cliquesfa = 0
cliquesme = 0
cliquesdi = 0

facil.addEventListener('click', clickfa)
function clickfa(){
    cliquesme=0
    cliquesdi=0
    cliquesfa++
    if(cliquesfa>=2){
        window.location.href = './jogo/index.html';
    } 
}
medio.addEventListener('click', clickme)
function clickme(){
    cliquesfa=0
    cliquesdi=0
    cliquesme++
    if(cliquesme>=2){
        window.location.href = './jogo/index2.html';
    } 
}
dificil.addEventListener('click', clickdi)
function clickdi(){
    cliquesme=0
    cliquesfa=0
    cliquesdi++
    if(cliquesdi>=2){
        window.location.href = './jogo/index3.html';
    } 
}