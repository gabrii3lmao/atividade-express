import express from "express";

const routes = express.Router();

export type Produtos = {
  id: number;
  name: string;
  price: number;
};

const produtos: Produtos[] = [];

routes.get("/", (req, res) => {
  return res.status(200).json(produtos);
});

routes.post("/", (req, res) => {
  const { name, price } = req.body;
  const id = produtos.length > 0 ? produtos[produtos.length - 1]!.id + 1 : 1;
  produtos.push({ id, name, price });
  return res.status(201).json({
    message: "Produto criado com sucesso",
    produto: { id, name, price },
  });
});

routes.get("/:id", (req, res) => {
  const id = parseInt(req.params.id);

  const produto = produtos.find((prod) => prod.id === id);

  if (!produto) {
    return res.status(404).json({ message: "Produto não encontrado" });
  }

  return res.status(200).json(produto);
});

routes.put("/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const { name, price } = req.body;
  const prodIndex = produtos.findIndex((prod) => prod.id === id);

  produtos[prodIndex] = { id, name, price };
  return res.status(200).json({
    message: "Produto atualizado com sucesso",
    produto: { id, name, price },
  });
});

routes.delete("/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const prodIndex = produtos.findIndex((prod) => prod.id === id);

  produtos.splice(prodIndex, 1);
  return res.status(200).json({
    message: "Produto removido com sucesso",
  });
});


export default routes;
