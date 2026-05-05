let assinaturaAtiva = true;
let bloqueado = false;
let testeGratis = false;

if((assinaturaAtiva && !bloqueado) || testeGratis) {
    console.log("Pode assistir conteúdo premium");
} else {
    console.log("Não pode assistirconteúdo premium");
}

let nome = "João";
let email = "Joao@email.com";
let senha = "123456"

if (nome !== "" && email.includes("@") && senha.lemgth >= 6) {
    console.log("Formulário Válido");
} else {
    console.log ("Formulário inválido")
}

let pago = true;
let enderecoValido = false;
let retiradoLoja = true;

if (pago &&(enderecoValido || retiradoLoja)) {
    console.log("Pedido pode ser entregue");
} else {

}

let pontuacao = 1200;
let tempo = 8;
let itemEspecial = false;

if ((pontuacao >= 10000 && tempo <= 10) || itemEspecial) {
    console.log("Ganhou bônus");
} else {
    console.log("Não ganhou bônus");
}