import { Router } from "express";
import { callPython } from "../services/pythonClient.js";

const router = Router();

router.get("/types", async (req, res) => {
  const result = await callPython("/music/types");
  if (result?.error) {
    console.error("/music/types python error:", result.error);
    return res.json({
      types: [
        { label: "유산소", key: "cardio" },
        { label: "근력운동", key: "strength" },
        { label: "스트레칭", key: "stretch" },
        { label: "균형 운동", key: "balance" },
        { label: "스포츠", key: "sports" },
        { label: "일상 활동", key: "daily" },
      ],
      fallback: true,
    });
  }
  res.json(result);
});

router.get("/moods", async (req, res) => {
  const result = await callPython("/music/moods");
  if (result?.error) {
    console.error("/music/moods python error:", result.error);
    return res.json({
      moods: [
        { label: "업비트", key: "upbeat" },
        { label: "집중", key: "focused" },
        { label: "차분", key: "chill" },
      ],
      fallback: true,
    });
  }
  res.json(result);
});

router.post("/recommend", async (req, res) => {
  const { category, mood } = req.body;
  const result = await callPython("/music/recommend", { category, mood });
  if (result?.error) {
    console.error("/music/recommend python error:", result.error);
    return res.json({
      source: "fallback",
      tracks: [
        { title: "Energy Flow", artist: "Yiruma" },
        { title: "Run Wild", artist: "Ludwig Göransson" },
        { title: "Keep Moving", artist: "Jungle" },
      ],
      message: "Python 서버 호출 실패. 샘플 제공합니다.",
      fallback: true,
    });
  }
  res.json(result);
});

export default router;
