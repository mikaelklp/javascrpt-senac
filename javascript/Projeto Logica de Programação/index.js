const prompt = require("prompt-sync")()
const { log } = require("console")
const fs = require("fs")

let herois = buscarHerois()
let deveContinuarPrograma = true

while (deveContinuarPrograma) {
    console.log("--------Sistema de heróis--------")
    console.log("Escolha uma das opções abaixo para seguir")
    console.log("1 - Criar herói\n2 - Listar heróis\n0 - Sair")
    const opcao = prompt()

    if (opcao === "1") {
        let nome = prompt(`Qual é o nome do heroi? `)
        let classeId = prompt("Qual é a classe? 1 = Guerreiro/ 2 = Mago/ 3 = Arqueiro ")
        let nivel = prompt(`Qual é o nivel do heroi? `)
        let vidaMaxima = prompt(`Qual é a vidaMaxima do heroi? `)
        let vidaAtual = prompt(`Qual é a vidaAtual do heroi? `)
        let mana = prompt(`Quanto de mana o heroi posui? `)
        let ativo = prompt("O usúario está ativo? 1 = Sim/ 0 = Não ")
        const dataDeCriacao = new Date();

        let classe
        if (classeId === "1") {
            classe = "Guerreiro"
        } else if (classeId === "2") {
            classe = "Mago"
        } else if (classeId === "3") {
            classe = "Arqueiro"
        }

        let heroi = {
            nome: nome,
            classe: classe,
            nivel: nivel,
            vidaMaxima: vidaMaxima,
            vidaAtual: vidaAtual,
            mana: mana,
            ativo: ativo,
            dataDeCriacao: dataDeCriacao
        }

        herois.push(heroi)
        salvarHerois(herois)

    } else if (opcao === "2") {
        console.log("---Listagem de herois---")
        for (let i = 0; i < herois.length; i++) {
            const heroi = herois[i];
            
            const posicao = i + 1
            console.log(`Heroi ${posicao}`)
            console.log(`Nome ${heroi.nome}`)
            console.log(`Classe ${heroi.classe}`)
            console.log(`Nivel ${heroi.nivel}`)
            console.log(`Vida maxima ${heroi.vidaMaxima}`)
            console.log(`Vida atual ${heroi.vidaAtual}`)
            console.log(`Mana ${heroi.mana}`)
            console.log(`Ativo ${heroi.ativo}`)
            console.log(`Data de criação ${heroi.dataDeCriacao}`)
            console.log("")
        }
    }
    else if (opcao === "3") {

    }
    else if (opcao === "0") {
        console.log("Finalizando o programa")
        deveContinuarPrograma = false
    }
}

function salvarHerois(listaHerois) {
    const arquivoJson = JSON.stringify(listaHerois, null, 2)

    fs.writeFileSync("herois.json", arquivoJson)
}

function buscarHerois() {
    try {
        const arquivoJson = fs.readFileSync("herois.json", "utf-8")

        const listaHerois = JSON.parse(arquivoJson)

        return listaHerois
    } catch (error) {
        const listaHeroisVasia = []
        salvarHerois(listaHeroisVasia)

        return listaHeroisVasia
    }
}