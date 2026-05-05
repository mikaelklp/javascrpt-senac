let aluno = {
    nome: "João",
    idade: 20,
    aprovado: true 
}

console.log(aluno.nome)
console.log(aluno.idade)
console.log(aluno.aprovado)

aluno.idade = 21

console.log(aluno.idade);

let propriedade = "idade"
console.log(aluno["propriedade"]);

aluno.curso = "Informática"

console.log(aluno.curso);

let alunoDois = {
    nome: "Maria",
    idade: 22,
    aprovado: false,
    curso: "Adminstração"
}

let alunos = [aluno, alunoDois]

console.log(alunos[1].nome);

for (const a of alunos) {
    console.log(`Nome ${a.nome}; Idade: ${a.idade}`);
}

let produto = {
    nome: "Celular",
    preco: 1500.99,
    estoque: 5
}

let usuario = {
    login: "admin",
    senha: "123",
    ativo: true
}