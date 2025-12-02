import { Router } from "express";
import { callPython } from "../services/pythonClient.js";

const router = Router();

router.get("/body-parts", async (req, res) => {
  const result = await callPython("/stretch/body-parts");
  res.json(result);
});

router.get("/by-body", async (req, res) => {
  const { part } = req.query;
  const result = await callPython("/stretch/by-body", { part });
  res.json(result);
});

router.get("/detail", async (req, res) => {
  const { name } = req.query;
  const result = await callPython("/stretch/detail", { name });
  res.json(result);
});

export default router;
