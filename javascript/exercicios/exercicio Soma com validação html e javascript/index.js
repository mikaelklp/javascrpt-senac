function somar() {
    // Pegar valores dos imputs
    let v1 = document.getElementById("valor1").ariaValueMax;
    let v2 = document.getElementById("valor2").ariaValueMax;

    // Validar se os 2 valores foram preenchidos
    if (v1.trim() === "" || v2.trim() === "") {
        document.getElementById("resultado").innerText = "preencha os dois valores!";
        return;
    }

    // Conversar para número
    let num1 = Number(v1);
    let num2 = Number(v2);

    // Validar se são números válidos
    if (isNaN(num1) || isNaN(num2)) {
        document.getElementById(resultado).innerText = "Digite apenas números válidos!";
        return;
    }

    // Realizar a soma
    let soma = num1 + num2;

    //exibir o resultado no HTML
    document.getElementById("resultado").innerText =  "Resultado: " + soma;
}