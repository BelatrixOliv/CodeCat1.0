const localPergunta = document.querySelector('label')
const localTexto = document.getElementById('perg')
const gato = document.querySelector('.cat')
const botao = document.querySelector('#pronto')
const caixa = document.querySelector('.box')
const divBorda = document.getElementById('div')
const lampadaDica = document.querySelector('.lampada')
const ratinho = document.createElement('img')
const dialog = document.querySelector(".dia")
const remover = document.querySelector("dialog .fechar")
let dica = document.querySelector(".par")
const voltar = document.querySelector(".seta")
let vitoriasme = Number(sessionStorage.getItem("vitoriasme")) || 0;

const perguntas = [
    "Oh não! a div do gatinho está muito apertada para ele! vamos arrumar isso, digite 'ok' para continuar",//0
    "comece selecionando a div, ela possui classe: .box",//1
    "Vamos começar ajustando a altura, primeiro: digite apenas a propriedade que usamos para isso(sem medidas)",//2
    "Agora coloque na altura um tamanho em pixels até achar um bom (ATENÇÃO: tamanhos muito grandes podem quebrar tudo!)",//3
    "Vamos fazer o mesmo processo agora com a largura. digite apenas a propriedade que usamos para isso(sem medidas)",//4
    "Agora coloque na largura um tamanho em pixels até achar um bom (ATENÇÃO: tamanhos muito grandes podem quebrar tudo!)", //5

    "margin-left altera a margem direita de uma caixa no html, digite 'ok' para continuar",//6
    "Dentro da sua div '.box', utilize a propriedade mencionada anteriormente para o gato pegar o rato! (use tamanho em px)",
    "Parabéns! você conclui esse nível. agora, se desejar, poderá ir para o próximo e avançar seus conhecimentos :) "
]

const dicas = [
    "lembrese: .box{}",//0
    "propriedade = height: ;",//1
    "propriedade = width: ;",//2
    "Lembre-se: margin-left: seu tamanho em px;"//4
]



localPergunta.innerText = (perguntas[0])


let etapaAtual = 0
let respostaFixa
let respostaFixa2
let escolha = ''

window.onload = function () {
    localTexto.value = ''
}


function gerenciarPerguntas() {
    let respostaDousuario = localTexto.value.replace(/\s+/g, '');

    if (respostaDousuario === "") {
        dialog.showModal()
        dica.innerText = "Voce esqueceu de digitar!"

        return;
    }

    if (etapaAtual == 0) {
        iniciarPartidame()
        if (respostaDousuario.toLowerCase() == "ok") {
            etapaAtual++;
            localTexto.value = ''
            localPergunta.innerText = (perguntas[1])

        } else {
            dialog.showModal()
            dica.innerText = "Resposta inválida!"

        }
    }

    else if (etapaAtual == 1) {
        const respostaCerta1 = '.box{}'

        if (respostaDousuario == respostaCerta1) {
            dialog.showModal()
            dica.innerText = "Ótimo! vamos para o próximo passo"

            localPergunta.innerText = (perguntas[2])

            respostaFixa2 = respostaDousuario
            localTexto.value = respostaFixa2
            etapaAtual++;

        } else {
            dialog.showModal()
            dica.innerText = "cheque se não esqueceu algum caractere!"

        }

    } else if (etapaAtual == 2) {

        if (respostaDousuario.includes('height')) {
            if (respostaDousuario.includes(':') && respostaDousuario.includes(';')) {
                if (respostaDousuario.includes('.box{') && respostaDousuario.includes('}')) {
                    dialog.showModal()
                    dica.innerText = "Ótimo! vamos para o próximo passo"
                    respostaFixa = respostaDousuario
                    localTexto.value = respostaFixa
                    etapaAtual++
                    localPergunta.innerText = (perguntas[3])
                } else {
                    alert("Não apague nada da resposta anterior!")
                }
            } else {
                dialog.showModal()
                dica.innerText = "Você esqueceu do caractere: ':' ou ';'"

            }
        } else {
            dialog.showModal()
            dica.innerText = "Está incorreto! você pode checar a dica se precisar :D"

        }

    } else if (etapaAtual == 3) {


        localTexto.value = respostaFixa


        if (respostaDousuario.includes('.box{') && respostaDousuario.includes('}') && respostaDousuario.includes('height:') && respostaDousuario.includes(';')) {
            if (/\d+/.test(respostaDousuario)) {
                if (respostaDousuario.includes('px')) {
                    dialog.showModal()
                    dica.innerText = "Muito bem!"

                    respostaFixa = respostaDousuario
                    respostaDousuario = respostaDousuario.replace(/\.box{/g, '')
                    respostaDousuario = respostaDousuario.replace(/}/g, '')
                    respostaDousuario = respostaDousuario.replace(/height:/g, '')
                    respostaDousuario = respostaDousuario.replace(/;/g, '')
                    respostaDousuario = respostaDousuario.replace(/px/g, '')



                    divBorda.style.height = respostaDousuario + "vmin"

                    localPergunta.innerText = "Digite: 'mudar' caso queira outro tamanho, ou 'continuar' se esse estiver bom"

                    etapaAtual++
                    localTexto.value = ''

                } else {
                    dialog.showModal()
                    dica.innerText = "Você esqueceu do: 'px' após o numero"
                }

            } else {
                dialog.showModal()
                dica.innerText = "Você esqueceu do tamanho em pixels!"


            }
        } else {
            dialog.showModal()
            dica.innerText = "Não apague nada da resposta anterior!"
        }



    } else if (etapaAtual == 4) {

        escolha = localTexto.value.replace(/\s+/g, '');

        if (escolha.toLowerCase() == 'continuar') {
            dialog.showModal()
            dica.innerText = "Vamos para o próximo passo então!"
            localPergunta.innerText = (perguntas[4])
            localTexto.value = respostaFixa2
            etapaAtual++;

        } else {
            localTexto.value = respostaFixa
            etapaAtual = 3
            localPergunta.innerText = (perguntas[3])
            return
        }

    } else if (etapaAtual == 5) {
        if (respostaDousuario.includes('width')) {
            if (respostaDousuario.includes(':') && respostaDousuario.includes(';')) {
                if (respostaDousuario.includes('.box{') && respostaDousuario.includes('}')) {

                    dialog.showModal()
                    dica.innerText = "Ótimo! vamos para o próximo passo"
                    respostaFixa = respostaDousuario
                    localTexto.value = respostaFixa
                    localPergunta.innerText = (perguntas[5])
                    etapaAtual++
                } else {
                    dialog.showModal()
                    dica.innerText =
                        alert("Não apague nada da resposta anterior!")
                }
            } else {
                dialog.showModal()
                dica.innerText = "Você esqueceu do caractere: ':' ou ';'"
            }
        } else {
            dialog.showModal()
            dica.innerText = "Está incorreto! você pode checar a dica se precisar :D"
        }

    } else if (etapaAtual == 6) {

        if (respostaDousuario.includes('.box{') && respostaDousuario.includes('}') && respostaDousuario.includes('width:') && respostaDousuario.includes(';')) {
            if (/\d+/.test(respostaDousuario)) {
                if (respostaDousuario.includes('px')) {
                    dialog.showModal()
                    dica.innerText = "Muito bem!"

                    respostaFixa = respostaDousuario
                    respostaDousuario = respostaDousuario.replace(/\.box{/g, '')
                    respostaDousuario = respostaDousuario.replace(/}/g, '')
                    respostaDousuario = respostaDousuario.replace(/width:/g, '')
                    respostaDousuario = respostaDousuario.replace(/;/g, '')
                    respostaDousuario = respostaDousuario.replace(/px/g, '')


                    divBorda.style.width = respostaDousuario + "vmin"

                    localPergunta.innerText = "Digite: 'mudar' caso queira outro tamanho, ou 'continuar' se esse estiver bom"

                    etapaAtual++
                    localTexto.value = ''

                } else {
                    dialog.showModal()
                    dica.innerText = "Você esqueceu do: 'px' após o numero"

                }

            } else {
                dialog.showModal()
                dica.innerText = "Você esqueceu do tamanho em pixels!"

            }
        } else {
            dialog.showModal()
            dica.innerText = "Não apague nada da resposta anterior!"

        }

    } else if (etapaAtual == 7) {
        escolha = localTexto.value.replace(/\s+/g, '');

        if (escolha.toLowerCase() == 'continuar') {
            dialog.showModal()
            dica.innerText = "Vamos para o próximo desafio então!"
            localPergunta.innerText = (perguntas[6])
            localTexto.value = ''
            etapaAtual++;

        } else {
            localTexto.value = respostaFixa
            etapaAtual = 6
            localPergunta.innerText = (perguntas[5])
            return
        }

    } else if (etapaAtual == 8) {


        ratinho.src = '../imgs/rato.png'
        divBorda.appendChild(ratinho)
        divBorda.style.width = 'clamp(20vmin, 200px, 27.5vmin)'
        divBorda.style.height = 'clamp(15vmin, 100px, 20vmin)'
        gato.classList.toggle("gatoleft")
        ratinho.classList.toggle("ratoRight")
        divBorda.style.position = "relative"

        if (respostaDousuario.toLowerCase() == "ok") {
            etapaAtual++;
            localTexto.value = '.box{}'
            localPergunta.innerText = (perguntas[7])

        } else {
            dialog.showModal()
            dica.innerText = "Resposta inválida!"
        }
    } else if (etapaAtual == 9) {
        if (respostaDousuario.includes(".box{") && respostaDousuario.includes("}")) {
            if (respostaDousuario.includes("margin")) {
                if (respostaDousuario.includes("-")) {
                    if (respostaDousuario.includes("left")) {
                        if (respostaDousuario.includes(":") && respostaDousuario.includes(";")) {
                            if (/\d+/.test(respostaDousuario) && respostaDousuario.includes('px')) {

                                respostaDousuario = respostaDousuario.replace(/\.box/g, '')
                                respostaDousuario = respostaDousuario.replace(/margin/g, '')
                                respostaDousuario = respostaDousuario.replace(/left/g, '')
                                respostaDousuario = respostaDousuario.replace(/-/g, '')
                                respostaDousuario = respostaDousuario.replace(/:/g, '')
                                respostaDousuario = respostaDousuario.replace(/;/g, '')
                                respostaDousuario = respostaDousuario.replace(/{/g, '')
                                respostaDousuario = respostaDousuario.replace(/}/g, '')
                                console.log(respostaDousuario)
                                gato.classList.remove("gatoleft")
                                respostaDousuario = respostaDousuario.replace(/px/g, '')
                                gato.style.left = "0"
                                gato.style.position = "absolute"
                                gato.style.setProperty("margin-left", respostaDousuario + 'vmin', 'important')






                                console.log(respostaDousuario)

                                if (respostaDousuario < 15) {
                                    dialog.showModal()
                                    dica.innerText = "O gatinho não pegou o rato! tente de novo, o gato precisa estar em cima do rato"
                                    return

                                } else if (respostaDousuario > 23) {
                                    dialog.showModal()
                                    dica.innerText = "Opa! assim o gatinho passou do rato, tente um valor menor que 23px"
                                    return

                                }

                                else {
                                    dialog.showModal()
                                    dica.innerText = "Muito bem! você conseguiu ajudar o gatinho a pegar o rato!"
                                    localPergunta.innerText = (perguntas[8])
                                    botao.innerText = "Próximo nível"
                                    etapaAtual++
                                }


                            } else {
                                dialog.showModal()
                                dica.innerText =
                                    alert('Você esqueceu do tamanho em px')
                            }

                        } else {
                            dialog.showModal()
                            dica.innerText = 'Você esqueceu dos dois pontos, ou do ponto e vírgula: ":" ou ";"'

                        }
                    } else {
                        dialog.showModal()
                        dica.innerText = 'Você esqueceu da direção: "left"'
                    }
                } else {
                    dialog.showModal()
                    dica.innerText = 'Você esqueceu do travessão: "-"'
                }
            } else {
                dialog.showModal()
                dica.innerText = 'Você esqueceu do: "margin"'
            }
        } else {
            dialog.showModal()
            dica.innerText = "Não apague nada da resposta anterior!"

        }


    } else if (etapaAtual == 10) {
        finalizarPartidame()
        vitoriasme++
        sessionStorage.setItem("vitoriasme", vitoriasme)
        window.location.href = './index3.html'
    }

}


function alertDica() {
    dialog.showModal()
    dica.innerText = 'Siga o enunciado para prosseguir'
    if (etapaAtual == 1) {
        dica.innerText = dicas[0]
    } else if (etapaAtual == 2) {
        dica.innerText = dicas[1]
    } else if (etapaAtual == 5) {
        dica.innerText = dicas[2]
    } else if (etapaAtual == 9) {
        dica.innerText = dicas[3]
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
lampadaDica.addEventListener('click', alertDica)
botao.addEventListener('click', gerenciarPerguntas)

voltar.addEventListener('click', volta)

function volta() {
    window.location.href = "../pg2.html"
}

function finalizarPartidame() {

    let inicio = Number(sessionStorage.getItem("inicioPartidame"));
    let fim = Date.now();

    let tempo = fim - inicio;

    let minutosme = Math.floor(tempo / 60000);
    let segundome = Math.floor((tempo % 60000) / 1000);

    sessionStorage.setItem("minutosme", minutosme);
    sessionStorage.setItem("segundome", segundome);
}


function iniciarPartidame() {
    sessionStorage.setItem("inicioPartidame", Date.now());
}