import { useState } from "react";

function App() {
  const [numero, setNumero] = useState("");
  const [resultado, setResultado] = useState("");

  function gerar() {
    if (numero <= 0 || numero === "") {
      setResultado("Digite um número válido!");
      return;
    }

    let numeros = "";

    for (let i = 1; i <= numero; i++) {
      numeros += i + " ";
    }

    setResultado(numeros);
  }

  return (
    <>
      <h2>Gerador de Números</h2>

      <input
        type="number"
        value={numero}
        onChange={(e) => setNumero(e.target.value)}
        placeholder="Digite um número"
      />

      <br /><br />

      <button onClick={gerar}>Gerar</button>

      <p>{resultado}</p>
    </>
  );
}

export default App;