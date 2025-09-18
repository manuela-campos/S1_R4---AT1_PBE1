const app = require("express")();
const fs = require("fs/promises");
const PORT = 2600;

// rota GET para adicionar dois números
app.get("/soma/:numUm/:numDois", (req, res) => {
  //
  try {
    const { numUm, numDois } = req.params;
    if (isNaN(numDois) || isNaN(numUm)) {
        return res.status(200).send("É necessário um valor númerico!");
    }
    const resultado = parseFloat(numUm) + parseFloat(numDois);
    res.status(200).send(`Resultado da soma: ${resultado}`);
  } catch (error) {
    res.status(500).send(" Valores inválidos. Tente novamente");
  }
});

// rota GET para adicionar dois números
app.get("/subtracao/:numUm/:numDois", (req, res) => {
  //
  try {
    const { numUm, numDois } = req.params;
    if (isNaN(numDois) || isNaN(numUm)) {
        return res.status(200).send("É necessário um valor númerico!");
    }
    const resultado = parseFloat(numUm) - parseFloat(numDois);
    res.status(200).send(`Resultado da subtração: ${resultado}`);
  } catch (error) {
    res.status(500).send(" Valores inválidos. Tente novamente");
  }
});

// rota GET para adicionar dois números
app.get("/multiplicacao/:numUm/:numDois", (req, res) => {
  //
  try {
    const { numUm, numDois } = req.params;
    if (isNaN(numDois) || isNaN(numUm)) {
        return res.status(200).send("É necessário um valor númerico!");
    }
    const resultado = parseFloat(numUm) * parseFloat(numDois);
    res.status(200).send(`Resultado da soma: ${resultado}`);
  } catch (error) {
    res.status(500).send(" Valores inválidos. Tente novamente");
  }
});

// rota GET para adicionar dois números
app.get("/divisao/:numUm/:numDois", (req, res) => {
  //
  try {
    const { numUm, numDois } = req.params;
    if (isNaN(numDois) || isNaN(numUm)) {
        return res.status(200).send("É necessário um valor númerico!");
    }
    const resultado = parseFloat(numUm) / parseFloat(numDois);
    res.status(200).send(`Resultado da soma: ${resultado}`);
  } catch (error) {
    return res.status(100).send("Erro: Divisão por zero não é permitida.");
  }
});

app.use((req, res) => {
  res.status(404).send("Página não encontrada!");
});

app.listen(PORT, () => {
  console.log(`Servidor executando em localhost na porta:${PORT}`);
});
