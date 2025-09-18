const express = require('express');
const app = require('express')();
const fs = require('fs/promises');
const PORT = 3001;

app.get("/operacao/:tipo", (req, res) => {
  const { tipo } = req.params;
  const { numUm, numDois } = req.query;

  const num1 = Number(numUm);
  const num2 = Number(numDois);

  if (isNaN(n1) || isNaN(n2)) {
    return res.send("Erro: Informe números válidos.");
  }

  let resultado;
  switch (tipo) {
    case "soma":
      resultado = num1 + num2;
      break;
    case "subtracao":
      resultado = num1 - num2;
      break;
    case "multiplicacao":
      resultado = num1 * num2;
      break;
    case "divisao":
      if (num2 === 0) return res.send("Erro: Divisão por zero não é permitida.");
      resultado = num1 / num2;
      break;
    default:
      return res.send("Erro: Tipo de operação inválido.");
  }

  res.send(`Resultado da ${tipo}: ${resultado}`);
});

app.use((req, res) => {
  res.status(404).send("Página não encontrada!");
});

app.listen(PORT, () => {
  console.log(`Servidor executando em localhost na porta:${PORT}`);
});
