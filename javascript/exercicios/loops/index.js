// for (let i = 5; i <= 50; i += 5) {
//     console.log(i);
// }

// let soma = 0;
// let numero

// do {
//     numero = Number(prompt("Digite um número (0 para parar):"));
//     soma += numero;
// } while (numero !== 0);

// let mensagem = "A soma total é: " + soma 
// alert(mensagem)

// console.log(mensagem);

 let tentativas = 0;

const loginCorreto = "admin";
const senhaCorreta = "1234";

while (tentativas < 3) {
    let login = prompt("Digite o login:");
    let senha = prompt("Digite a senha:");

    if (login === loginCorreto && senha === senhaCorreta) {
        alert("Login realizado com sucesso");
        break;
    } else {
        tentativas++;
        console.log("Login ou senha incorretos");

        if (tentativas === 3) {
            console.log("Conta bloqueada");
        }
    }
}

// for (let i = 1; i <= 100; i++) {
//     if (i % 3 === 0 && i % 5 === 0) {
//         console.log("FizzBuzz");
//     } else if (i % 3 === 0) {
//         console.log("Fizz");
//     } else if (i % 5 === 0) {
//         console.log("Buzz");
//     } else {
//         console.log(i);
//     }
// }