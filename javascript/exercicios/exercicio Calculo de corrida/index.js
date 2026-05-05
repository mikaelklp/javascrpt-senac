const prompt = require("prompt-sync")()

function criarConta(distancia, tempo) {
    let valorTotal = 0

    const taxaBase = 5
    const valorEmKm = distancia * 2
    const valorEmMinutos = tempo * 0.5

    const valorFinal = taxaBase + valorEmKm + valorEmMinutos
let mensagemFinal

    if (valorFinal > 50) {
        mensagemFinal = "Corrida cara"
    } else {
        mensagemFinal = "Corrida dentro do padrao"
    }

    const resultado = {
        valorFinal,
        mensagemFinal
    }
    
   return resultado
    
}

let calcularNovaCoridaOuSair = true

console.log("Bem vindo ao app! Escolha uma das opções");
while (calcularNovaCoridaOuSair) {
    console.log("1 - Calcular nova corrida \n0 Sair");
    const opcao = prompt();

    if (opcao === "1") {
        const distancia = prompt("Quantos quilômetros você quer? ")
        const tempo = prompt("Quanto tempo em minutos você quer? ")

        const resultado = criarConta(distancia, tempo)

        console.log(`A corrida vai custar ${resultado.valorFinal}`);
        console.log(`A quantidade de quilômetros são ${distancia}`);
        console.log(`O tempo que vai levar será ${tempo}`)
    } else if (opcao === "0") {
        console.log("Finalizando aplicativo...");

        calcularNovaCoridaOuSair = false
    }

    
}