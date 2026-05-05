let usuarios = []

for (i = 0; i < 5; i++) {
    let nomeInput = prompt(`Qual é o nome do usuário ${i + 1}?`)
    let ativoInput = prompt("O usúario está ativo? 1 = Sim/ 0 = Não")
    let dataDeNascimentoInput = prompt(`Qual é a data de nacimento do usuário ${i + 1}? (AAAA-MM-DD)`)

    let usuario = {
        nome: nomeInput,
        ativo: ativoInput,
        dataDeNascimento: new Date(dataDeNascimentoInput)
    }

    usuarios.push(usuario)
}

console.log("---------Todos os usuarios---------");
for (const usuario of usuarios) {
    exibirUsuario(usuario)
}

let  quantidadeAtivos = 0
console.log("--------Usuáros ativos--------");
for (const usuario of usuarios) {
    if (usuarioTaAtivo()) {
        quantidadeAtivos++

        exibirUsuario(usuario)
    }
}

console.log(`Quantidade de usuários ativos ${quantidadeAtivos}`);

function calcularIdade(dataDeNascimento) {
    let hoje = new Date().getFullYear()
    let anoAtual = hoje.getFullYear()
    let anoDataDeNascimento = dataDeNascimento.getFullYear()

    let idade = anoAtual - anoDataDeNascimento

    let mesAtual = hoje.getMonth()
    let diaAtual = hoje.getDate()

    let mesNascimento = dataDeNascimento.getMonth()
    let diaNascimento = dataDeNascimento.getDate()

    if (mesAtual < mesNascimento || (mesAtual == mesNascimento && diaAtual < diaNascimento))

    return idade


}

function exibirUsuario(usuario) {
    let ativoOutput
    if(usuarioTaAtivo()) {
        ativoOutput = "Sim"
    }else {
        ativoOutput = "Não"
    }
}