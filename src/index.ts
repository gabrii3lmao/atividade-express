import express from "express";
import path from "path";
import helmet from "helmet";
import { fileURLToPath } from "url";
import routes from "../routes/index.js";
import produtosRoutes from "../routes/produtos.js"
import voosRoutes from "../routes/voos.js";
import pingRoutes from "../routes/ping.js";
import alunoRoutes from "../routes/alunos.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

app.use(helmet());
app.use(express.json());
app.use(express.urlencoded({extended: true}));
app.use(express.static(path.join(__dirname, "../public")));

app.use("/", routes);
app.use("/produtos", produtosRoutes);
app.use("/ping", pingRoutes);
app.use("/voos", voosRoutes);
app.use("/alunos", alunoRoutes);

app.listen(3000, () => {
    console.log("Server is running on port 3000");
});