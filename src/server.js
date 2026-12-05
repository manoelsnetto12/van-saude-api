
import express from "express";
import cors from "cors";

const app = express();

app.use(cors());
app.use(express.json());

// Rota inicial
app.get("/", (req, res) => {
  res.json({
    sistema: "Van Saúde",
    mensagem: "API funcionando corretamente!",
    versao: "1.0.0"
  });
});

// Rota de verificação
app.get("/api/health", (req, res) => {
  res.status(200).json({
    status: "online",
    sistema: "Van Saúde API"
  });
});

export default app;

