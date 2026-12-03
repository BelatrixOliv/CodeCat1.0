const localPergunta = document.querySelector('label')
const localTexto = document.getElementById('perg')
const gato = document.querySelector('.cat')
const botao = document.querySelector('#pronto')
const caixa = document.querySelector('.box')
const divBorda = document.getElementById('div')
const lampadaDica = document.querySelector('.lampada')
const teve = document.querySelector('.tv')
const botao2 = document.createElement('button')
const dialog = document.querySelector(".dia")
const remover = document.querySelector("dialog .fechar")
let dica = document.querySelector(".par")
const voltar = document.querySelector(".seta")
let vitoriasdi = Number(sessionStorage.getItem("vitoriasdi")) || 0;

let etapaAtual = 0
let printar

console.log("atualizado")


const perguntas = [
    'Oh não! o seu gatinho se assustou e agora está preso no teto! :O vamos ajuda-lo, digite "ok" para começar',//0
    'No CSS, usamos a propriedade: "display: flex" para que os "filhos" da caixa fiquem possiveis de serem alinhados. digite "ok" novamente',//1
    'dentro da sua div, vamos começar então usando a propriedade: "display: flex"',//2
    'Para alinhar algo na horizontal usamos o: align-items, junto da posição que queremos(centro,esquerda....). digite "ok" novamente',//3
    'Agora use a propriedade mencionada anteriormente para seu gatinho ir para o centro! (mantenha a direção em inglês) ',//4
    'Já no centro do sentido vertical, usamos a mesma lógica, só que com a propriedade: justify-content. digite "ok" novamente',//5
    'Agora use a propriedade mencionada anteriormente para seu gatinho finalmente ir para o centro da caixa! ',//6
    'Vamos agora mexer com Javascript! mas antes, primeiro precisamos de um botão, crie um utilizando a tag: <button>',//7
    'No javascript, quando queremos selecionar elementos do html, usamos o "const". digite "ok" para continuar',//8
    'isso porque é um elemento que não muda, é algo ->constante<-, por isso: const. digite "ok" novamente',//9
    'Primeiro, vamos declarar a sua constante, então apenas digite: "const"',//10
    'Evite usar espaços no nome da const(exemplo: nome da const), ou caracteres especiais(exemplo: ç,ã,é,@...) digite "ok" novamente',//11
    'Ao lado de "const", dê apenas 1 espaço e um nome. (Utilize o nome: meuBotao)->evite espaços e caracteres especiais',//12
    'Antes, é importante saber que a classe do botão que você criou é: ".botaoClicar". (digite ok)',//13
    'Agora, vamos usar: "document.querySelector(".botaoClicar")", que serve para: pegar o primeiro elemento no HTML com classe: ".botaoClicar". (digite ok)',//14
    'Agora vamos atribuir o método para a nossa variavel, não se esqueça da classe do botão: ".botaoClicar"',//15
    'O objetivo é fazer com que ao clicar no botão, algo apareça na tela, para isso vamos aprender funções e eventos e aplicar no que aprendemos. (digite ok)',//16
    'Função: é um bloco de código reutilizável projetado para executar uma tarefa específica ou calcular um valor -> digite "ok" para continuar a explicação',//17
    'Exemplo: toda vez que um botão é clicado, a função faz uma soma, ou mostra algo na tela(como por exemplo um alert). digite "ok" de novo',//18
    'Estrutura da função: function nomeDafuncao(){seu codigo aqui} -> vamos praticar isso agora! digite "ok" novamente',//19
    'Dentro da sua função, use o metodo: alert() e digite qualquer coisa ATENÇÃO -> use aspas, pois diz ao Javascript que isso é um texto',//20
    'Vamos agora fazer com que ao clicar o botão que criamos, a sua mensagem apareça! digite "ok"',//21
    'Para isso, vamos usar o: addEventListener. que chama um evento(como: click) para um elemento específico. (digite ok)',//22
    "Estrutura que vamos usar: seuElemento.addEventListener('click', nomeDaFuncaoCriada) -> utilizaremos a nossa função e botão (digite ok)",//23
    "Vamos lá, complete com o que falta. Lembre-se -> função: mostrarAlgoNatela, botão: meuBotao",//24
    'Agora é só executar clicando no seu botão! :D',//25
    'Parabens! você finalizou o nível! Obrigado por jogar :) digite qualquer coisa no campo de texto e clique no botão caso queira ir para a tela de início'//26
]

localPergunta.innerText = (perguntas[0])

const dicas = [
    'digite: "display: flex;" dentro da sua div', //et = 2
    'lembre-se: align-items: a direção para onde quer que os itens sejam alinhados;',//4
    'lembre-se: justify-content: a direção para onde quer que os itens sejam alinhados;',//6
    'lembre-se: <button></button>',//7
    'Use: const meuBotao',//12
    'Lembre-se: document.querySelector(".botaoClicar") -> EXPLICAÇÃO: método do javascript para pegar o primeiro elemento no HTML com classe: ".botaoClicar"',//15
    'Resposta: function mostrarAlgoNatela() {alert("SUA MENSAGEM AQUI")}',
    "Lembre-se: seuElemento.addEventListener('click', nomeDaFuncaoCriada)"
]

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
        iniciarPartidadi()
        if (respostaDousuario.toLowerCase() == "ok") {
            etapaAtual++;
            localTexto.value = ''
            localPergunta.innerText = (perguntas[1])

        } else {
            dialog.showModal()
            dica.innerText = "Resposta inválida!"
        }


    } else if (etapaAtual == 1) {
        if (respostaDousuario.toLowerCase() == "ok") {
            etapaAtual++
            localTexto.value = '.minhaDiv{}'
            localPergunta.innerText = (perguntas[2])

        } else {
            dialog.showModal()
            dica.innerText = "Resposta inválida!"
        }



    } else if (etapaAtual == 2) {
        if (respostaDousuario.includes('display')) {
            if (respostaDousuario.includes('flex')) {
                if (respostaDousuario.includes(':') && respostaDousuario.includes(';')) {
                    dialog.showModal()
                    dica.innerText = "Ótimo! Vamos para o próximo passo agora"
                    etapaAtual++
                    localPergunta.innerText = (perguntas[3])
                    localTexto.value = ''
                    localTexto.placeholder = "Curiosidade: isso depende do flex-direction"
                } else {
                        dialog.showModal()
                        dica.innerText = 'Você esqueceu de colocar: ":" ou ";"'
                }
            } else {
                dialog.showModal()
                dica.innerText = 'Você esqueceu de colocar: "flex"'
            }
        } else {
            dialog.showModal()
            dica.innerText = 'Você esqueceu de colocar: "display"'
        }

    } else if (etapaAtual == 3) {
        if (respostaDousuario.toLowerCase() == "ok") {
            etapaAtual++
            localTexto.value = '.minhaDiv{}'
            localPergunta.innerText = (perguntas[4])
            localTexto. localTexto.placeholder = ''
           
            

        } else {
            dialog.showModal()
            dica.innerText = "Resposta inválida!"
        }
    } else if (etapaAtual == 4) {
        if (respostaDousuario.includes('align-items')) {
            if (respostaDousuario.includes('center')) {
                if (respostaDousuario.includes(':') && respostaDousuario.includes(';')) {
                    divBorda.style.alignItems = 'center'
                    

                    dialog.showModal()
                    dica.innerText = 'Ótimo! Vamos para o próximo passo agora'
                    etapaAtual++
                    localTexto.value = ''
                    localPergunta.innerText = (perguntas[5])
                } else {
                    dialog.showModal()
                    dica.innerText = 'Você esqueceu de colocar: ":" ou ";"'
                }
            } else {
                dialog.showModal()
                dica.innerText = 'Você esqueceu de colocar a direção do alinhamento do gatinho!'
            }
        } else {
            dialog.showModal()
            dica.innerText = 'Cheque se você digitou a propriedade corretamente'
        }
    } else if (etapaAtual == 5) {
        if (respostaDousuario.toLowerCase() == "ok") {
            etapaAtual++
            localTexto.value = '.minhaDiv{}'
            localPergunta.innerText = (perguntas[6])
            localTexto.placeholder = "Curiosidade: isso depende do flex-direction"

        } else {
            dialog.showModal()
            dica.innerText = "Resposta inválida!"
        }
    } else if (etapaAtual == 6) {
        if (respostaDousuario.includes('justify-content')) {
            if (respostaDousuario.includes('center')) {
                if (respostaDousuario.includes(':') && respostaDousuario.includes(';')) {
                    divBorda.style.justifyContent = 'center'
                    dialog.showModal()
                    dica.innerText = 'Muito bem! Você conseguiu ajudar o gatinho!! :D'
                    localPergunta.innerText = (perguntas[7])
                    localTexto.value = ""
                    etapaAtual++
                     localTexto.placeholder = ""

                } else {
                    dialog.showModal()
                    dica.innerText = 'Você esqueceu de colocar: ":" ou ";"'
                }
            } else {
                dialog.showModal()
                dica.innerText = 'Você esqueceu de colocar a direção do alinhamento do gatinho!'
            }
        } else {
            dialog.showModal()
            dica.innerText = 'Cheque se você digitou a propriedade corretamente'
        }
    } else if (etapaAtual == 7) {

        if (respostaDousuario.includes('<button>')) {
            if (respostaDousuario.includes('</button>')) {

                divBorda.appendChild(botao2)
                dialog.showModal()
                dica.innerText = "Muito bem! vamos para o próximo passo"
                botao2.style.width = '10vmin'
                botao2.innerText = 'Botão'
                localPergunta.innerText = (perguntas[8])
                localTexto.value = ''
                etapaAtual++

            } else {
                dialog.showModal()
                dica.innerText = "Você esqueceu de fechar a tag!"
            }

        } else {
            dialog.showModal()
            dica.innerText = "Cheque se não esqueceu algum caractere"
        }

    } else if (etapaAtual == 8) {
        if (respostaDousuario.toLowerCase() == "ok") {
            etapaAtual++;
            localTexto.value = ''
            localPergunta.innerText = (perguntas[9])

        } else {
            dialog.showModal()
            dica.innerText = "Resposta inválida!"
        }
    } else if (etapaAtual == 9) {
        if (respostaDousuario.toLowerCase() == "ok") {
            etapaAtual++;
            localTexto.value = ''
            dialog.showModal()
            dica.innerText = 'Vamos praticar agora!'
            localPergunta.innerText = (perguntas[10])

        } else {
            dialog.showModal()
            dica.innerText = "Resposta inválida!"
        }
    } else if (etapaAtual == 10) {
        if (respostaDousuario.includes('const')) {
            dialog.showModal()
            dica.innerText = "Muito bem! vamos para o próximo passo"
            etapaAtual++
            localPergunta.innerText = (perguntas[11])
            localTexto.value = ''
        } else {
            dialog.showModal()
            dica.innerText = 'Cheque se não esqueceu algum caractere, ou se digitou certo! o correto é: const'
        }
    } else if (etapaAtual == 11) {
        if (respostaDousuario.toLowerCase() == "ok") {
            etapaAtual++;
            localPergunta.innerText = (perguntas[12])
            localTexto.value = 'const'

        } else {
            dialog.showModal()
            dica.innerText = "Resposta inválida!"
        }
    } else if (etapaAtual == 12) {
        let respostaDousuario = localTexto.value

        if (respostaDousuario.includes('const')) {
            if (respostaDousuario.includes(' ')) {
                if (respostaDousuario.includes('meuBotao')) {
                    etapaAtual++
                    localPergunta.innerText = (perguntas[13])
                    localTexto.value = ''
                    
                } else {
                    dialog.showModal()
                    dica.innerText = 'Cheque se você digitou: meuBotao'
                }

            } else {
                dialog.showModal()
                dica.innerText = 'Não se esqueça do espaço entre "const" e "meuBotao"'
            }
        } else {
            dialog.showModal()
            dica.innerText = 'Não apague nada da resposta anterior! ela é importante para o código funcionar depois'
        }


    } else if (etapaAtual == 13) {
        if (respostaDousuario.toLowerCase() == "ok") {
            etapaAtual++;
            localTexto.value = ''
            dialog.showModal()
            dica.innerText = "Vamos ver mais um pouco sobre Javascript"
            localPergunta.innerText = (perguntas[14])

        } else {
            dialog.showModal()
            dica.innerText = "Resposta inválida!"
        }
    } else if (etapaAtual == 14) {
        if (respostaDousuario.toLowerCase() == "ok") {
            etapaAtual++;
            localTexto.value = 'const meuBotao = '
            dialog.showModal()
            dica.innerText = "Hora de praticar! o que foi explicado agora é um método muito importante do Javascript, vamos usa-lo agora"
            localPergunta.innerText = (perguntas[15])

        } else {
            dialog.showModal()
            dica.innerText = "Resposta inválida!"
        }
    } else if (etapaAtual == 15) {
        if (respostaDousuario.includes('const') && respostaDousuario.includes('meuBotao') && respostaDousuario.includes('=')) {
            if (respostaDousuario.includes('document.querySelector')) {
                if (respostaDousuario.includes('(') && respostaDousuario.includes(')')) {
                    if (respostaDousuario.includes('"')) {
                        if (respostaDousuario.includes('.botaoClicar')) {
                            etapaAtual++;
                            localPergunta.innerText = (perguntas[16])
                            localTexto.value = ''
                            dialog.showModal()
                            dica.innerText = 'Muito bem! vamos agora aprender um novo conceito para finalizar essa etapa'



                        } else {
                            dialog.showModal()
                            dica.innerText = 'Você esqueceu da classe do botão -> .botaoClicar'
                        }
                    } else {
                        dialog.showModal()
                        dica.innerText = 'Talvez você tenha esqucido das aspas -> " "'
                    }
                } else {
                    dialog.showModal()
                    dica.innerText = 'Talvez você tenha esqucido dos parênteses -> "(" e ")"'
                }
            } else {
                dialog.showModal()
                dica.innerText = 'Cheque se você escreveu o método -> "document.querySelector" e se não falta nenhum caractere'
            }
        } else {
            dialog.showModal()
            dica.innerText = 'Não apague nada da resposta anterior! ela é importante para o código funcionar'
        }
        //.......................................................................
    } else if (etapaAtual == 16) {
        if (respostaDousuario.toLowerCase() == "ok") {
            etapaAtual++;
            localTexto.value = ''
            localPergunta.innerText = (perguntas[17])

        } else {
            dialog.showModal()
            dica.innerText = "Resposta inválida!"
        }

    } else if (etapaAtual == 17) {
        if (respostaDousuario.toLowerCase() == "ok") {
            etapaAtual++;
            localTexto.value = ''
            localPergunta.innerText = (perguntas[18])

        } else {
            dialog.showModal()
            dica.innerText = "Resposta inválida!"
        }
    } else if (etapaAtual == 18) {
        if (respostaDousuario.toLowerCase() == "ok") {
            etapaAtual++;
            localTexto.value = 'function mostrarAlgoNatela() {}'
            localPergunta.innerText = (perguntas[20])

        } else {
            dialog.showModal()
            dica.innerText = "Resposta inválida!"
        }
    } else if (etapaAtual == 19) {
        if (respostaDousuario.includes('function') && respostaDousuario.includes('mostrarAlgoNatela') && respostaDousuario.includes('(') && respostaDousuario.includes(')') && respostaDousuario.includes('{') && respostaDousuario.includes('}')) {
            if (respostaDousuario.includes('"')||respostaDousuario.includes("'")) {
                if (respostaDousuario.includes('alert')) {
                    respostaDousuario = respostaDousuario.replace(/function/g, '')
                    respostaDousuario = respostaDousuario.replace(/mostrarAlgoNatela/g, '')
                    respostaDousuario = respostaDousuario.replace(/\(/g, '')
                    respostaDousuario = respostaDousuario.replace(/\)/g, '')
                    respostaDousuario = respostaDousuario.replace(/{/g, '')
                    respostaDousuario = respostaDousuario.replace(/}/g, '')
                    respostaDousuario = respostaDousuario.replace(/alert/g, '')
                    respostaDousuario = respostaDousuario.replace(/"/g, '')

                    printar = respostaDousuario
                    localTexto.value = ''
                    etapaAtual++
                    localPergunta.innerText = (perguntas[22])
                    dialog.showModal()
                    dica.innerText = 'Vamos para o próximo passo! agora vamos atribuir essa função para a nossa constante: meuBotao'
                } else {
                    dialog.showModal()
                    dica.innerText = 'Você esqueceu de digitar: alert()'
                }
            } else {
                dialog.showModal()
                dica.innerText = 'Você esqueceu das aspas!'
            }


        } else {
            dialog.showModal()
            dica.innerText = 'Não apague nada do que estava antes!'
        }
    } else if (etapaAtual == 20) {
        if (respostaDousuario.toLowerCase() == "ok") {
            etapaAtual++;
            localTexto.value = ''
            localPergunta.innerText = (perguntas[23])

        } else {
            dialog.showModal()
            dica.innerText = "Resposta inválida!"
        }
    } else if (etapaAtual == 21) {
        if (respostaDousuario.toLowerCase() == "ok") {
            etapaAtual++;
            localTexto.value = '.addEventListener()'
            localPergunta.innerText = (perguntas[24])

        } else {
            dialog.showModal()
            dica.innerText = "Resposta inválida!"
        }
    } else if (etapaAtual == 22) {
        if (respostaDousuario.includes('.addEventListener') && respostaDousuario.includes('(') && respostaDousuario.includes(')')) {
            if (respostaDousuario.includes('meuBotao')) {
                if (respostaDousuario.includes('click')) {
                    if (respostaDousuario.includes('mostrarAlgoNatela')) {
                        if (respostaDousuario.includes("'")) {
                            dialog.showModal()
                            dica.innerText = 'Muito bem! agora a sua constante meuBotao vai executar a função: mostrarAlgoNatela, que vai exibir sua mensagem quando o evento "click" acontecer!'
                            localPergunta.innerText = (perguntas[25])
                            localTexto.value = ''
                            return
                        } else {
                            dialog.showModal()
                            dica.innerText = 'Você esqueceu das aspas simples!'
                        }

                    } else {
                        dialog.showModal()
                        dica.innerText = 'Você esqueceu da função'
                    }
                } else {
                    dialog.showModal()
                    dica.innerText = "Você esqueceu do evento: 'click'"
                }
            } else {
                dialog.showModal()
                dica.innerText = 'Você esqueceu do botão!'
            }
        } else {
            dialog.showModal()
            dica.innerText = 'Não apague nada que estava escrito antes!'
        }
    } else if (etapaAtual==23){
         window.location.href="../projeto.html"
    }
}

console.log("oolao")


function mostrarNatela() {
    if (etapaAtual == 22) {
        finalizarPartidadi()
        vitoriasdi++
        sessionStorage.setItem("vitoriasdi", vitoriasdi)
        alert(printar)
        localPergunta.innerText = (perguntas[26])
        botao.innerText ='Voltar ao hub'
        etapaAtual++
    } else {
        return
    }
}



botao2.addEventListener('click', mostrarNatela)



function alertDicas() {
    dialog.showModal()
    dica.innerText = 'Siga o enunciado para prosseguir'
    if (etapaAtual == 2) {
        dica.innerText = dicas[0]
    } else if (etapaAtual == 4) {
        dica.innerText = dicas[1]
    } else if (etapaAtual == 6) {
        dica.innerText = dicas[2]
    } else if (etapaAtual == 7) {
        dica.innerText = dicas[3]
    } else if (etapaAtual == 12) {
        dica.innerText = dicas[4]
    } else if (etapaAtual == 15) {
        dica.innerText = dicas[5]
    } else if (etapaAtual == 19) {
        dica.innerText = dicas[6]
    } else if (etapaAtual == 22) {
        dica.innerText = dicas[7]
    } else if (etapaAtual==23){
        dica.innerText = "Digite qualquer coisa e clique no botão abaixo caso queira ir para a tela de início"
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

lampadaDica.addEventListener('click', alertDicas)
botao.addEventListener('click', gerenciarPerguntas)

voltar.addEventListener('click', volta)

function volta(){
    window.location.href = "../pg2.html"
}

function finalizarPartidadi() {

    let inicio = Number(sessionStorage.getItem("inicioPartidadi"));
    let fim = Date.now();

    let tempo = fim - inicio;

    let minutosdi = Math.floor(tempo / 60000);
    let segundodi = Math.floor((tempo % 60000) / 1000);

    sessionStorage.setItem("minutosdi", minutosdi);
    sessionStorage.setItem("segundodi", segundodi);
}


function iniciarPartidadi() {
    sessionStorage.setItem("inicioPartidadi", Date.now());
}