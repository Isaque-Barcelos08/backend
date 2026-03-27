const express = require("express");
const { v4: uuidv4 } = require("uuid");

const app = express();
app.use(express.json());

const imobiliaria = [];

app.post("/imobiliaria", (req, res) => {
  const { descricao, categoria, area_construida, valor } = req.body;

  if (categoria !== "vender" && categoria !== "comprar") {
    return res.status(400).json({
      erro: "É permitido apenas a opção vender ou comprar na categoria",
    });
  }

  if (valor < 0) {
    return res.status(400).json({
      erro: "números negativos não são permitidos no valor",
    });
  }

  const imovel = {
    id: uuidv4(),
    descricao,
    categoria,
    area_construida,
    valor,
  };

  imobiliaria.push(imovel);

  return res.status(201).json(imovel);
});

app.get("/imobiliaria", (req, res) => {
  const { id } = req.query;

  if (id) {
    const imovel = imobiliaria.find((c) => c.id === id);

    if (!imovel) {
      return res.status(404).json({
        erro: "imóvel não encontrado",
      });
    }

    return res.status(200).json(imovel);
  }

  return res.status(200).json(imobiliaria);
});

app.get("/imobiliaria/categoria/:categoria", (req, res) => {
  const { categoria } = req.params;

  if (categoria !== "vender" && categoria !== "comprar") {
    return res.status(400).json({
      erro: "categoria inválida",
    });
  }

  const imoveis = imobiliaria.filter((c) => c.categoria === categoria);

  if (imoveis.length === 0) {
    return res.status(404).json({
      erro: "imóvel não encontrado",
    });
  }

  return res.status(200).json(imoveis);
});

app.patch("/imobiliaria/:id", (req, res) => {
  const { id } = req.params;
  const { descricao, categoria, area_construida, valor } = req.body;

  const imovel = imobiliaria.find((c) => c.id === id);

  if (!imovel) {
    return res.status(404).json({
      erro: "imóvel não encontrado",
    });
  }

  if (categoria !== undefined) {
    if (categoria !== "vender" && categoria !== "comprar") {
      return res.status(400).json({
        erro: "É permitido apenas a opção vender ou comprar na categoria",
      });
    }

    imovel.categoria = categoria;
  }

  if (valor !== undefined) {
    if (valor < 0) {
      return res.status(400).json({
        erro: "números negativos não são permitidos no valor",
      });
    }

    imovel.valor = valor;
  }

  if (descricao !== undefined) {
    imovel.descricao = descricao;
  }

  if (area_construida !== undefined) {
    imovel.area_construida = area_construida;
  }

  return res.status(200).json(imovel);
});

app.listen(3000, () => {
  console.log("Servidor iniciado na porta 3000");
});