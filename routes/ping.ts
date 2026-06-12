import express from "express";
const routes = express.Router();


routes.get("/", (req, res) => {
    res.json({ pong: true });
})

export default routes;