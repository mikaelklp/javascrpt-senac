// // exemplo com funcao
// console.log("Olá, aluno!");
// console.log("Olá, aluno!");
// console.log("Olá, aluno!");

// // exemplo com funcao
// console.log("---------Exemplo com funcao---------")

// function saudacao() {
//     console.log("Olá, aluno!")
// }

// saudacao()
// saudacao()
// saudacao()

// function saudacaoComParametros(nome, idade) {
//     console.log(`Olá. ${nome}. Você tem ${idade} anos de idade`);
// }

// saudacaoComParametros("João", 18)
// saudacaoComParametros("Maria", 20)
// saudacaoComParametros("Guilherme", 26)


function soma(a, b) {
    const soma = a + b
    return soma
}

const resultado = soma(10, 5)
console.log(`resultado ${resultado}`)


function verificarIdade(idade) {
    if(idade >= 18) {
        return "Maior de idade"
    } else {
        return "Menor de idade"
    }
}

console.log(verificarIdade(18));

const resultadoIdade = verificarIdade(15)
console.log(resultadoIdade);