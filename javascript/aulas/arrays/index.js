let nome1 = "Ana"
let nome2 = "Carlos"
let nome3 = "João"

//console.log(nome1)
//console.log(nome2)
//console.log(nome3)

let nomes = ["Ana", "Pedro", "João", "Carlos"]

//console.log(nomes[0])
//console.log(nomes[1])
//console.log(nomes[2])

let posicoaoCarlos = 0;

for (let i = 1; 1 < nomes.length; i++){
    console.log(nomes[i]);

    if (nomes[i] == "Carlos"){
        pocicaoCarlos = i
    }
}

console.log("posicao carlos " + posicaoCarlos);
console.log("nomes length " + nomes.length)

nomes[1] = "Camila"

console.log(nomes);

let dadosDiferentes = ["Guilhermes", 26, true, "Douglas"]
console.log(dadosDiferentes);

