const localPergunta = document.querySelector('label')
const divDasperguntas = document.querySelector('.perguntas')
const localTexto = document.getElementById('perg')
const img = document.createElement('img')
const botao = document.querySelector('#pronto')
const caixa = document.querySelector('.box')
const nomeh1 = document.createElement('h1')
const divInivisivel = document.getElementById('div')
const lampadaDica = document.querySelector('.lampada')
const dialog = document.querySelector(".dia")
const remover = document.querySelector("dialog .fechar")
let dica = document.querySelector(".par")
const voltar = document.querySelector(".seta")
let vitoriasfa = Number(sessionStorage.getItem("vitoriasfa")) || 0;

divInivisivel.classList.add("minhaDiv")
divInivisivel.style.border = 'none'

const perguntas = [
    "dentro do seu <img>, adicione um 'src' com o caminho da imagem: ./imgs/gatinho",//0
    "Agora adicione um nome para seu gatinho como um titulo principal(uma tag h1)",//1
    //mesma pergunta:
    "Então vamos estilizar com CSS! Primeiro, comece selecionando o seu h1",//2
    "Agora dentro do CSS do h1, use a propriedade: 'color' e adicione uma cor ao título",//3
    //mesma pergunta:
    "Vamos estilizar de novo com CSS, selecione a caixa que seu gatinho está. use a classe: '.box'",//4
    "Agora vamos mudar a cor do background, use a propriedade: 'background-color' e adicione uma cor para o fundo", //5
    //mesma pergunta:
    "Além dessa caixa onde seu gatinho está, ele também está dentro de outra caixa, que é uma div (digite 'ok' e pressione o botão pronto para continuar) ", //6
    "Essa div possui a classe '.minhaDiv', vamos começar então selecionando ela com CSS no nosso código", //7
    "Adicione uma borda azul ou amarela do tipo: 'solida' na sua div. lembre-se do border e de sua estrutura",//8
    "Parabéns! você conclui esse nível. agora, se desejar, poderá ir para o próximo e avançar seus conhecimentos :) "
]

const dicas = [
    'Estrutura correta: <img src="./imgs/gatinho">',
    'Não se esqueça dos h1 ou de fechar a tag ;) -> <h1>seu nome aqui</h1>',
    'Lembre-se: No CSS usamos o nome do elemento html ou a classe seguido de chaves para seleciona-lo -> h1{}',
    'Lembre-se: no color, temos que colocar ":" depois do nome da propriedade e ";" para fechar ela -> color: ... ;',
    "Aqui é a mesma lógica do h1, a diferença é que ao invés de h1, usamos o .box -> .box{} ",
    'Lembre-se: background-color: ... ;',
    'lembre-se: .minhaDiv{}',
    "Lembre-se: border: tamanho em px tipo da borda e cor -> border: 1px solid yellow/blue;"
]


let etapaAtual = 0
let corDousuario;
let respostaFixa;
const cor1 = 'yellow'
const cor2 = 'blue'



localPergunta.innerText = (perguntas[0])
localTexto.value = "<img>"


function gerenciarPerguntas() {

    let respostaDousuario = localTexto.value.replace(/\s+/g, '');

    if (respostaDousuario === "") {
        dialog.showModal()
        dica.innerText = "Voce esqueceu de digitar!"
        return;
    }

    if (etapaAtual === 0) {
        iniciarPartidafa();

        const respostaCerta1 = '<img src="./imgs/gatinho">'


        if (respostaDousuario === respostaCerta1.replace(/\s+/g, '')) {

            img.src = "../imgs/WhatsApp Image 2026-07-27 at 15.57.06.jpeg-Photoroom.png";
            divInivisivel.appendChild(img);
            dialog.showModal()
            dica.innerText = "Muito bem!"
            localPergunta.innerText = (perguntas[1]);
            localTexto.value = "";
            etapaAtual++;


        }
        else if (respostaDousuario != respostaCerta1.replace(/\s+/g, '')) {
            dialog.showModal()
            dica.innerText = "A resposta não está correta, cheque se falta algum caractere ou se possui caracteres extras"
        }

    } else if (etapaAtual === 1) {

        if (respostaDousuario.includes('<h1>') && respostaDousuario.includes('</h1>')) {

            respostaDousuario = respostaDousuario.replace(/<h1>/g, '')
            respostaDousuario = respostaDousuario.replace(/<\/h1>/g, '')
            nomeh1.textContent = respostaDousuario;
            nomeh1.style.color = "white"
            divInivisivel.appendChild(nomeh1);
            dialog.showModal()
            dica.innerText = "muito bem!"
            localTexto.value = "";
            localPergunta.innerText = "No CSS, quando queremos mexer em algum elemento html, escrevemos o nome dele(ou a classe) seguido de: '{}'. digite 'ok' para seguir"

            etapaAtual++

        } else {
            dialog.showModal()
            dica.innerText = "Cheque se não esqueceu algum caractere! você pode dar uma olhadinha na dica :D"

        }

    } else if (etapaAtual === 2) {

        if (respostaDousuario.toLowerCase() == 'ok') {
            localPergunta.innerText = (perguntas[2])
            localTexto.value = ""
            etapaAtual++
        } else {
            dialog.showModal()
            dica.innerText = "resposta invalida"

        }

    } else if (etapaAtual === 3) {

        if (respostaDousuario.includes('h1{') && respostaDousuario.includes('}')) {
            dialog.showModal()
            dica.innerText = "Ótimo! agora vamos para o próximo passo"
            respostaFixa = respostaDousuario
            localTexto.value = respostaFixa
            localPergunta.innerText = (perguntas[3])
            etapaAtual++;

        } else {
            alert("Você deve ter esquecido algum caractere")

        }

    } else if (etapaAtual === 4) {

        if (respostaDousuario.includes('color:') && respostaDousuario.includes(';')) {
            if (respostaDousuario.includes('h1{') && respostaDousuario.includes('}')) {

                respostaDousuario = respostaDousuario.replace(/color:/g, '')
                respostaDousuario = respostaDousuario.replace(/;/g, '')
                respostaDousuario = respostaDousuario.replace(/h1{/g, '')
                respostaDousuario = respostaDousuario.replace(/}/g, '')
                console.log(respostaDousuario)

                if (respostaDousuario == '') {
                    dialog.showModal()
                    dica.innerText = "Você esqueceu da cor!"

                    return
                }

                dialog.showModal()
                dica.innerText = "Muito bem! agora o nome do seu gatinho possui uma cor muito massa"



                corDousuario = respostaDousuario
                nomeh1.style.color = corDousuario
                localPergunta.innerText = (perguntas[4])
                localTexto.value = ""
                etapaAtual++;

            } else {
                dialog.showModal()
                dica.innerText = "Não apague nada da sua resposta anterior! ela é crucial para essa parte funcionar."

            }
        } else {
            dialog.showModal()
            dica.innerText = "Cheque se não esqueceu algum caractere!"

        }

    } else if (etapaAtual === 5) {

        if (respostaDousuario.includes('.box{') && respostaDousuario.includes('}')) {
            dialog.showModal()
            dica.innerText = "Isso mesmo! agora vamos para o próximo passo"
            respostaFixa = respostaDousuario
            localTexto.value = respostaFixa
            localPergunta.innerText = (perguntas[5])
            etapaAtual++;
        }
        //-----------------------------------------------------------------------------------------------------------------------------
    } else if (etapaAtual === 6) {

        if (respostaDousuario.includes('background-color:') && respostaDousuario.includes(';')) {
            if (respostaDousuario.includes('.box{') && respostaDousuario.includes('}')) {

                respostaDousuario = respostaDousuario.replace(/background-color:/g, '')
                respostaDousuario = respostaDousuario.replace(/;/g, '')
                respostaDousuario = respostaDousuario.replace(/\.box{/g, '')
                respostaDousuario = respostaDousuario.replace(/}/g, '')

                if (respostaDousuario == '') {
                    dialog.showModal()
                    dica.innerText = "Você esqueceu da cor!"

                    return
                }

                dialog.showModal()
                dica.innerText = "Você está indo muito bem!"
                corDousuario = respostaDousuario
                caixa.style.backgroundColor = corDousuario
                localTexto.value = ""
                localPergunta.innerText = (perguntas[6])
                etapaAtual++;

            } else {
                dialog.showModal()
                dica.innerText = "Não apague nada da sua resposta anterior! ela é crucial para essa parte funcionar."

            }
        } else {
            dialog.showModal()
            dica.innerText = "Cheque se não esqueceu algum caractere!"
        }


    } else if (etapaAtual === 7) {
        let respostaCerta2 = 'ok'

        if (respostaDousuario.toLowerCase() == respostaCerta2) {
            localPergunta.innerText = (perguntas[7])
            localTexto.value = ''
            etapaAtual++;
        }

    } else if (etapaAtual === 8) {

        if (respostaDousuario.includes('.minhaDiv{') && respostaDousuario.includes('}')) {
            dialog.showModal()
            dica.innerText = "Ótimo! vamos para o próximo passo agora"
            respostaFixa = respostaDousuario;
            localTexto.value = respostaFixa
            localPergunta.innerText = (perguntas[8])
            etapaAtual++

        } else {
            dialog.showModal()
            dica.innerText = "Cheque se não esqueceu algum caractere, ou se a classe está escrita corretamente"
        }

    } else if (etapaAtual === 9) {

        //paragrafoDadica.innerText = "Lembre-se: border: tipo da borda, tamanho em px, cor"
        if (respostaDousuario.includes('.minhaDiv{') && respostaDousuario.includes('}')) {
            if (respostaDousuario.includes('border:')) {
                if (respostaDousuario.includes('solid')) {
                    if (/\d+/.test(respostaDousuario) && respostaDousuario.includes('px')) {
                        if (respostaDousuario.includes(cor1) || respostaDousuario.includes(cor2)) {
                            divInivisivel.style.border = '2px solid white';

                            dialog.showModal()
                            dica.innerText = "Muito bem! isso que apareceu em volta do seu gatinho é a borda da div onde seu gatinho está! no html, divs são caixas que servem para agrupar outros elementos do html, que nesse caso, é o seu gatinho e o nome dele."
                            respostaDousuario = respostaDousuario.replace(/\.minhaDiv{/g, '')
                            respostaDousuario = respostaDousuario.replace(/}/g, '')
                            respostaDousuario = respostaDousuario.replace(/border:/g, '')
                            respostaDousuario = respostaDousuario.replace(/solid/g, '')

                            if (respostaDousuario.includes(cor1)) {
                                divInivisivel.style.borderColor = cor1
                                respostaDousuario = respostaDousuario.replace(/yellow/g, '')
                            } else {
                                divInivisivel.style.borderColor = cor2
                                respostaDousuario = respostaDousuario.replace(/blue/g, '')
                            }

                            divInivisivel.style.borderWidth = respostaDousuario
                            localPergunta.innerText = (perguntas[9])
                            botao.innerText = 'Próximo nível'
                            etapaAtual++


                        } else {
                            dialog.showModal()
                            dica.innerText = "você esqueceu de colocar uma das cores!"
                        }

                    } else {
                        dialog.showModal()
                        dica.innerText = "Você não adicionou o tamanho em pixels!"

                    }
                } else {
                    dialog.showModal()
                    dica.innerText = "Você esqueceu do tipo da borda: 'solid'"

                }
            } else {
                dialog.showModal()
                dica.innerText = "Você esqueceu de colocar o: 'border:', ou dos dois pontos"

            }
        }

    } else if (etapaAtual == 10) {
        finalizarPartidafa()
        vitoriasfa++
        sessionStorage.setItem("vitoriasfa", vitoriasfa)
        window.location.href = './index2.html';
       
    }
}


function alertDica() {
    dialog.showModal()
    dica.innerText = 'Siga o enunciado para prosseguir'
    if (etapaAtual == 0) {
        dica.innerText = dicas[0]
    } else if (etapaAtual == 1) {
        dica.innerText = dicas[1]
    } else if (etapaAtual == 3) {
        dica.innerText = dicas[2]
    } else if (etapaAtual == 4) {
        dica.innerText = dicas[3]
    } else if (etapaAtual == 5) {
        dica.innerText = dicas[4]
    } else if (etapaAtual == 6) {
        dica.innerText = dicas[5]
    } else if (etapaAtual == 8) {
        dica.innerText = dicas[6]
    } else if (etapaAtual == 9) {
        dica.innerText = dicas[7]
    }
}


function fechar() {
    dialog.close()
}

dialog.addEventListener("submit", (event) => {
    if (event.target === dialog) {
        dialog.close()
    }
    if (event.target === remover) {
        dialog.close()
    }
})
remover.addEventListener("click", fechar)
lampadaDica.addEventListener("click", alertDica)
botao.addEventListener("click", gerenciarPerguntas);


voltar.addEventListener('click', volta)

function volta(){
    window.location.href = "../pg2.html"
}

function finalizarPartidafa() {

    let inicio = Number(sessionStorage.getItem("inicioPartidafa"));
    let fim = Date.now();

    let tempo = fim - inicio;

    let minutosfa = Math.floor(tempo / 60000);
    let segundofa = Math.floor((tempo % 60000) / 1000);

    sessionStorage.setItem("minutosfa", minutosfa);
    sessionStorage.setItem("segundofa", segundofa);
}


function iniciarPartidafa() {
    sessionStorage.setItem("inicioPartidafa", Date.now());
}