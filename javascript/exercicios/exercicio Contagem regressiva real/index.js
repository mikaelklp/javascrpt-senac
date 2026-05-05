let intervalo;

function iniciar() {
    let segundos = document.getElementById("tempo").value;

    clearInterval(intervalo)

    document.getElementById("contador").innerText = segundos;

    intervalo = setInterval(() => {
        segundos--;

        document. getElementById("contador").innerText = segundos;

        if (segundos <= 0) {
            clearInterval(intervalo);
        }
    }, 1000);
}