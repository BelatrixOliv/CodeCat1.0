// Seleção de dificuldade: clique duas vezes na opção desejada.
const facil = document.querySelector('.facil');
const medio = document.querySelector('.medio');
const dificil = document.querySelector('.dificil');

if (facil) facil.addEventListener('dblclick', () => {
    window.location.href = './jogo/index.html';
});
if (medio) medio.addEventListener('dblclick', () => {
    window.location.href = './jogo/index2.html';
});
if (dificil) dificil.addEventListener('dblclick', () => {
    window.location.href = './jogo/index3.html';
});
