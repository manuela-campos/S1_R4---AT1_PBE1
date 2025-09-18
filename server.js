const express = require('express');
const app = require('express')();
const fs = require('fs/promises');
const PORT = 3000;

app.get("/calculadora", (req, res) => {
  const { operacao, numUm, numDois } = req.query;

  const n1 = Number(numUm);
  const n2 = Number(numDois);

  if (isNaN(n1) || isNaN(n2)) {
    return res.send("Erro: Informe números válidos.");
  }

  let resultado;
  switch (operacao) {
    case "soma":
      resultado = n1 + n2;
      break;
    case "subtracao":
      resultado = n1 - n2;
      break;
    case "multiplicacao":
      resultado = n1 * n2;
      break;
    case "divisao":
      if (n2 === 0) return res.status(200).send("Erro: Divisão por zero não é permitida.");
      resultado = n1 / n2;
      break;
    default:
      return res.status(500).send("Erro: Operação inválida.");
  }

  res.status(200).send(`Resultado: ${resultado}`);
});

app.use((req, res) => {
  res.status(404).send("Página não encontrada!");
});

app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});