import express from 'express';
import type { Request, Response, Router } from 'express';
const routes = express.Router();



routes.get("/", (req: Request, res: Response) => {
    let name = "Gabriel Moura";
    let age = 18;

    res.json({ name, age });
});




export default routes;