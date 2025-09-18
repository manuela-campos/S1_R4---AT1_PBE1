const express = require("express");
const app = require("express")();
const fs = require("fs/promises");
const PORT = 6000;

app.get("/imc", (req, res) => {
  const { peso, altura } = req.query;

  const p = parseInt(peso);
  const a = parseFloat(altura);

  if (isNaN(p) || isNaN(a) || a <= 0) {
    return res.send("Valores inválidos para peso e altura.");
  }

  const imc = p / (a * a);
  let classificador;

  if (imc < 18.5) classificador = "Abaixo peso";
  else if (imc < 25) classificador = "Peso normal";
  else if (imc < 30) classificador = "Sobrepeso";
  else classificador = "Acima do Peso";

  res.send(`IMC: ${imc.toFixed(2)} - ${classificador}`);
});

app.use((req, res) => {
  res.status(404).send("Página não encontrada!");
});

app.listen(PORT, () => {
  console.log(`Servidor executando em localhost na porta:${PORT}`);
});
