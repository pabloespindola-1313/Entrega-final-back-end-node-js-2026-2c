import express from "express";
import cors from "cors";
import bodyParser from "body-parser";
import "dotenv/config";
import productsRouter from "./routes/products.routes.js";
import authRouter from "./routes/auth.routes.js";
import verificarToken from "./middlewares/auth.middleware.js"

const app = express();

app.use(cors());
app.use(bodyParser.json());
app.use("/api/products", verificarToken, productsRouter);
app.use("/auth", authRouter);

app.get("/", (req, res) => {
  res.send("Nuestra API está funcionando!!!");
});

app.use((req, res) => {
  res.status(404).send("Error 404: Ruta no encontrada");
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Servidor funcionando en http://localhost:${PORT}`);
});
