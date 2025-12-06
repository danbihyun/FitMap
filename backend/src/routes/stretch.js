import { Router } from "express";
import { callPython } from "../services/pythonClient.js";

const router = Router();

router.get("/body-parts", async (req, res) => {
  const result = await callPython("/stretch/body-parts");
  if (result?.error) {
    console.error("/stretch/body-parts python error:", result.error);
    return res.json({
      parts: ["목", "어깨", "허리", "다리"],
      fallback: true,
    });
  }
  res.json(result);
});

router.get("/by-body", async (req, res) => {
  const { part } = req.query;
  const result = await callPython("/stretch/by-body", { part });
  if (result?.error) {
    console.error("/stretch/by-body python error:", result.error, "part=", part);
    return res.json({
      items: [
        { name: `${part} 스트레칭 A` },
        { name: `${part} 스트레칭 B` },
      ],
      fallback: true,
    });
  }
  res.json(result);
});

router.get("/detail", async (req, res) => {
  const { name } = req.query;
  const result = await callPython("/stretch/detail", { name });
  if (result?.error) {
    console.error("/stretch/detail python error:", result.error, "name=", name);
    return res.json({
      name,
      muscle_group: "",
      description: "스트레칭 정보를 불러올 수 없습니다.",
      fallback: true,
    });
  }
  res.json(result);
});

export default router;
