import express from "express";
import cors from "cors";

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());             // autorise le front à appeler l'API
app.use(express.json());

// petite route test
app.get("/api/hello", (req, res) => {
  res.json({ message: "Message depuis Le backend(index.js)" });
});

app.listen(PORT, () => {
  console.log(`API démarrée sur http://localhost:${PORT}`);
});
