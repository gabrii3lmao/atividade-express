import express from 'express';

const routes = express.Router();

routes.get("/", (req, res) => {
    res.json({ produtos: [] });
})

routes.get("/:id", (req, res) => {
    console.log(req.params);
    const id = req.params.id;

    res.json({ id, name: 'teclado xyz', price: 90 })
})

export default routes;