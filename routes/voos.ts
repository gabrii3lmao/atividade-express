import express from "express";
const routes = express.Router();


routes.get("/:from/:to", (req, res) => {
    const from = req.params.from;
    const to = req.params.to;

    res.json({ flight: { from: from.toUpperCase(), to: to.toUpperCase(), price: 2000 } });
})

export default routes;