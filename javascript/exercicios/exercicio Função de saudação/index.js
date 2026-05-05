function criarSaudacao(nome, tipoUsuario, horario) {
    if (nome === "") {
        return "Nome não informado"
    }

    if (tipoUsuario !== "admin" && tipoUsuario !== "cliente" && tipoUsuario !== "visitante") {
        return "Tipo de usúario invalido"
    }
    if (horario < 0 || horario > 23) {
        return "Horário inválido"
    }

    let mensagemHorario
    if (horario >= 0 && horario < 11) {
        mensagemHorario = "Bom Dia"
    } else if (horario >=12 && horario <= 17) {
        mensagemHorario = "boa Tarde"
    }else {
        mensagemHorario = "Boa Noite"
    }

    const mensagemFinal = `${mensagemHorario}, ${nome}, ${mensagemUsuario}`
    return "Mensagem final"
}

const nomeUsuario = "Guilherme"
const tipoUsuario = "admin"
const horario = 12

const resultado = criarSaudacao("Mikael", "admin", 12)
console.log(resultado)