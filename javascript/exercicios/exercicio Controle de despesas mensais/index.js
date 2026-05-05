let quantidadeDeDespesas = Number(prompt("Quantas despesas serão registradas? "))

let despesas = []
for (let i = 0; i < quantidadeDeDespesas; i++) {
    let despesa = Number(prompt("Digite o valor das despesa"))
    despesas.push(despesa);
}

let total = 0;
for (let valor of despesas) {
    total += valor;
}

let maior = despesas[0];
for (let valor of despesas) {
    if (valor > maior){
        maior = valor;
    }
}

let maioresQue100 = 0;
for (let valor of despesas) {
    if (valor > 100) {
        maioresQue100++;
    }
}

console.log("Total gastos:", total);
console.log("Maior despesas:", maior);
console.log("Despesas maiores que 100:", maioresQue100)