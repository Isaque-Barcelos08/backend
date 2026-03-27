const express = require("express");

const app = express();
const PORT = 3000;

app.use(express.json());

const produtos = [];

app.post("/produtos", (req, res) => {
    const { nome, preco } = req.body;

    if (!nome || typeof nome !== "string") {
        return res.status(400).json({ erro: "Nome é obrigatório" });
    }

    if (typeof preco !== "number" || preco < 0 || Number.isNaN(preco)) {
        return res.status(400).json({ erro: "Preço inválido" });
    }

    const novoProduto = {
        nome,
        preco,
    };

    produtos.push(novoProduto);

    return res.status(201).json(novoProduto);
});

app.get("/produtos", (req, res) => {
    return res.status(200).json(produtos);
});

app.get("/produtos/:nome", (req, res) => {
    const { nome } = req.params;

    const produto = produtos.find((p) => p.nome === nome);

    if (!produto) {
        return res.status(404).json({ erro: "Produto não encontrado" });
    }           

    return res.status(200).json(produto);
});

app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
}); 