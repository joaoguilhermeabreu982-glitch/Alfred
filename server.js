const express = require("express");
const cors = require("cors");
const path = require("path");
require("dotenv").config();

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

// Servir a interface do Alfred
app.use(express.static(path.join(__dirname, "public")));

// Verificação de status
app.get("/api/status", (req, res) => {
  res.json({
    online: true,
    assistant: "Alfred",
    system: "Backend funcionando"
  });
});

// Inicializar servidor
app.listen(PORT, () => {
  console.log(`Alfred online em http://localhost:${PORT}`);
});