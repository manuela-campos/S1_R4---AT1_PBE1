const app = require('express')();
const fs = require('fs/promises');
const PORT = 5000;

app.get("/saudacao/:nome", (req, res) => {
  const { nome } = req.params;
  const hora = req.query.hora

  let saudacao;

    if (hora>=0 && hora<=11){
        saudacao = "Bom dia!!";
    } else if(hora>=12 && hora<=17){
        saudação = "Boa tarde!!";
    } else if (hora >= 18 && hora < 24){
        saudacao = "Boa noite";
    }else {
        return res.status(200).send("Erro: Informe uma hora válida (0-23).");
    }
   
    res.status(300).send(`${saudacao}, ${nome}!`);
});

app.use((req, res) => {
  res.status(404).send("Página não encontrada!");
});

app.listen(PORT, () => {
  console.log(`Servidor executando em localhost na porta:${PORT}`);
});
