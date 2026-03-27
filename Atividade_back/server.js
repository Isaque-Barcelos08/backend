const express = require("express");
const { v4: uuidv4 } = require("uuid");

const app = express();
const PORT = 3000;

app.use(express.json());

const contas = [];

app.post("/contas", (req, res) => {
  const { nome, saldo } = req.body;

  if (typeof saldo !== "number" || saldo < 0 || Number.isNaN(saldo)) {
    return res.status(400).json({
      erro: "Saldo inválido",
    });
  }

  if (!nome || typeof nome !== "string") {
    return res.status(400).json({
      erro: "Nome é obrigatório",
    });
  }

  const numero = uuidv4().slice(0, 6).toUpperCase();

  const novaConta = {
    numero,
    nome,
    saldo,
  };

  contas.push(novaConta);

  return res.status(201).json(novaConta);
});

app.get("/contas", (req, res) => {
  return res.status(200).json(contas);
});

app.get("/contas/:numero", (req, res) => {
  const { numero } = req.params;

  const conta = contas.find((c) => c.numero === numero.toUpperCase());

  if (!conta) {
    return res.status(404).json({
      erro: "Conta não encontrada",
    });
  }

  return res.status(200).json(conta);
});

app.get("/contas-busca", (req, res) => {
  const { numero } = req.query;

  const conta = contas.find((c) => c.numero === String(numero).toUpperCase());

  if (!conta) {
    return res.status(404).json({
      erro: "Conta não encontrada",
    });
  }

  return res.status(200).json(conta);
});

app.patch("/contas/:numero", (req, res) => {
  const { numero } = req.params;
  const { saldo } = req.body;

  if (typeof saldo !== "number" || saldo < 0 || Number.isNaN(saldo)) {
    return res.status(400).json({
      erro: "Saldo inválido",
    });
  }

  const conta = contas.find((c) => c.numero === numero.toUpperCase());

  if (!conta) {
    return res.status(404).json({
      erro: "Conta não encontrada",
    });
  }

  conta.saldo = saldo;

  return res.status(200).json(conta);
});

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});