import { Router } from "express";
import { callPython } from "../services/pythonClient.js";

const router = Router();

router.get("/types", async (req, res) => {
  const result = await callPython("/music/types");
  res.json(result);
});

router.get("/moods", async (req, res) => {
  const result = await callPython("/music/moods");
  res.json(result);
});

router.post("/recommend", async (req, res) => {
  const { category, mood } = req.body;
  const result = await callPython("/music/recommend", { category, mood });
  res.json(result);
});

export default router;
