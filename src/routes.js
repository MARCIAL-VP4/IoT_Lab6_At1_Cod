import { Router } from "express";
import axios from "axios";
import { saveVisualization, getVisualization } from "./visualizeStore.js";

const router = Router();

router.get("/data", async (req, res) => {
  try {
    const response = await axios.get("https://callback-iot.up.railway.app/data");
    const data = response.data;
    const lastTwo = data.slice(-2);
    return res.json(lastTwo);
  } catch (error) {
    return res.status(500).json({ error: "Falha ao buscar dados" });
  }
});

router.post("/visualize", (req, res) => {
  saveVisualization(req.body);
  return res.json({ status: "Dados recebidos com sucesso", data: req.body });
});

router.get("/visualize", (req, res) => {
  return res.json(getVisualization());
});

export default router;
