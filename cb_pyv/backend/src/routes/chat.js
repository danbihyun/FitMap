import { Router } from "express";

const router = Router();

router.get("/start", (req, res) => {
  res.json({
    message: "무엇을 도와드릴까요?",
    options: [
      { id: 1, label: "운동 리스트" },
      { id: 2, label: "스트레칭" },
      { id: 3, label: "노래 추천" }
    ]
  });
});

export default router;
