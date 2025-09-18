const app = require("express")();
const fs = require("fs/promises");
const PORT = 4000;

app.get("/ano/:ano", (req, res) => {
  const { ano } = req.params;
  const anoNum = parseInt(ano);

  const bissexto =  (anoNum % 4 === 0 && anoNum % 100 !== 0) || anoNum % 400 === 0;


  if (bissexto) {
    res.status(200).send(`O ano ${anoNum} é ano bissexto`);
  } else {
    res.status(200).send(`O ano ${anoNum} não é bissexto`);
  }

});

app.use((req, res) => {
  res.status(404).send("Página não encontrada!");
});

app.listen(PORT, () => {
  console.log(`Servidor executando em localhost na porta:${PORT}`);
});