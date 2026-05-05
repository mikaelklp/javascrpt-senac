const prompt = require("prompt-sync")()

let deveContinuar = true

console.log("Bem vindo ao programa! Escolha uma das opções");
while (deveContinuar) {
    console.log("1 - Cadastrar novo nome\n0 - Sair")
    const opcao = prompt();

    if (opcao === "1") {
    const nome = prompt("Qual é o seu nome? ")

    console.log(`O nome é ${nome}`)
    }else if (opcao === "0") {
        console.log("Finalizando programa...");
        
        deveContinuar = false
    }
}
