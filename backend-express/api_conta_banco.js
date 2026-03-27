const express = require("express");
const { v4: uuidv4 } = require("uuid");

const app = express();

app.use(express.json());

// CRUD => Create, Read, Update e Delete
const alunos = {};

app.get("/", (req, res) => {
  res.json({ msg: "API simples com Express!" });
});

app.post("/contas", (req, res) => {
  const conta = req.body;
  console.log(conta?.saldo);
  const saldo= Number(conta?saldo); // NaN ... 35.89
  console.log(saldo);
  alunos[idAluno] = aluno;
  res.json({ msg: "Aluno adicionado com sucesso", data: aluno });
});

app.get("/alunos", (req, res) => {
  res.json({ alunos: Object.values(alunos) });
});

app.get("/alunos/:id", (req, res) => {
  const idAluno = req.params.id;
  res.json({ aluno: alunos[idAluno] });
});

// DELETE /alunos por query string => /?var1=valor1&var2=valor2
app.delete("/alunos", (req, res) => {
  const id = req.query.id;
  console.log(alunos[id]);
  if (id && alunos[id]) {
    delete alunos[id];
    console.log(alunos[id]);
    res.json({ msg: "Aluno excluído com sucesso" });
  } else {
    res.status(400).json({ msg: "Aluno não encontrado" });
  }
});

// PATCH => atualiza parcialmente o recurso, não precisa enviar todas as propriedades
// PUT = mandar o objeto (recurso) completo para atualizar

app.put("/alunos", (req, res) => {
  const id = req.query.id;
  if (id && alunos[id]) {
    const aluno = req.body;
    aluno.id = id;
    alunos[id] = aluno;
    res.json({ msg: "Aluno atualizado com sucesso"});
  } else {
    res.status(400).json({ msg: "Aluno não encontrado"});
  }
});
app.listen(8000, () => {
  console.log("Servidor aguardando na porta 8000");
});
