import express from "express";

const routes = express.Router();

export type Alunos = {
  id: number;
  name: string;
  course: string;
};

const alunos: Alunos[] = [];

routes.get("/", (req, res) => {
  return res.status(200).json(alunos);
});

routes.post("/", (req, res) => {
  const { name, course } = req.body;
  const id = alunos.length > 0 ? alunos[alunos.length - 1]!.id + 1 : 1;
  alunos.push({ id, name, course });
  return res.status(201).json({
    message: "Alun criado com sucesso",
    produto: { id, name, course },
  });
});

routes.get("/:id", (req, res) => {
  const id = parseInt(req.params.id);

  const aluno = alunos.find((prod) => prod.id === id);

  if (!aluno) {
    return res.status(404).json({ message: "aluno não encontrado" });
  }

  return res.status(200).json(aluno);
});

routes.put("/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const { name, course } = req.body;
  const prodIndex = alunos.findIndex((prod) => prod.id === id);

  alunos[prodIndex] = { id, name, course };
  return res.status(200).json({
    message: "aluno atualizado com sucesso",
    aluno: { id, name, course },
  });
});

routes.delete("/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const prodIndex = alunos.findIndex((prod) => prod.id === id);

  alunos.splice(prodIndex, 1);
  return res.status(200).json({
    message: "aluno removido com sucesso",
  });
});

export default routes;
