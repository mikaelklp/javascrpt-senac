let quantidadeDeAlunos = prompt("Quantos alunos existem na turma? ")

let notas = []
for (let i = 0; i < quantidadeDeAlunos; i++) {
    let nota = prompt("Qual é a nota dos aluno? ")
    notas.push(Number(nota))
}

for (let i = 0; i < notas.length; i++) {
    aluno = i + 1
    console.log("Nota " + aluno + ": " + notas[i]);
}

let soma = 0
for (let i = 0; i < notas.length; i++) {
    soma += notas[i]
}

let media = soma / notas.length

console.log ("valor da média das notas: " + media);

let numeroDeAlunosAcimaDaMedia = 0
for (let i = 0; i < notas.length; i++) {
    if (notas[i] > media) {
        numeroDeAlunosAcimaDaMedia += 1
    }
}

console.log("Numero de alunos acima da média: " + numeroDeAlunosAcimaDaMedia);