import { Router } from "express";
import { callPython } from "../services/pythonClient.js";

const router = Router();

// 1번 선택 후: 1-1, 1-2 메뉴
router.get("/menu", async (req, res) => {
  res.json({
    options: [
      { id: "body", label: "부위별" },
      { id: "category", label: "카테고리별" }
    ]
  });
});

// 1-1: 부위 리스트
router.get("/body-parts", async (req, res) => {
  const result = await callPython("/exercise/body-parts");
  if (result?.error) {
    console.error("/exercise/body-parts python error:", result.error);
    return res.json({
      parts: ["상체", "하체", "전신"],
      fallback: true,
    });
  }
  res.json(result);
});

// 특정 부위 운동 리스트 (GET)
router.get("/by-body", async (req, res) => {
  const { part } = req.query;
  const result = await callPython(`/exercise/by-body?part=${encodeURIComponent(part)}`);
  if (result?.error) {
    console.error("/exercise/by-body python error:", result.error, "part=", part);
    return res.json({
      items: [
        { name: `${part} 운동 A` },
        { name: `${part} 운동 B` },
      ],
      fallback: true,
    });
  }
  res.json(result);
});

// 1-2: 카테고리 리스트
router.get("/categories", async (req, res) => {
  const result = await callPython("/exercise/categories");
  if (result?.error) {
    console.error("/exercise/categories python error:", result.error);
    return res.json({
      categories: ["유산소", "근력운동", "스트레칭", "스포츠"],
      fallback: true,
    });
  }
  res.json(result);
});

// 특정 카테고리 운동 리스트 (GET)
router.get("/by-category", async (req, res) => {
  const { category } = req.query;
  const result = await callPython(`/exercise/by-category?category=${encodeURIComponent(category)}`);
  if (result?.error) {
    console.error("/exercise/by-category python error:", result.error, "category=", category);
    return res.json({
      items: [
        { name: `${category} 운동 A` },
        { name: `${category} 운동 B` },
      ],
      fallback: true,
    });
  }
  res.json(result);
});

// 운동 상세 (GET)
router.get("/detail", async (req, res) => {
  const { name, weight = 70 } = req.query;
  const result = await callPython(`/exercise/detail?name=${encodeURIComponent(name)}&weight=${weight}`);
  if (result?.error) {
    console.error("/exercise/detail python error:", result.error, "name=", name);
    return res.json({
      name,
      muscle_group: "",
      difficulty: "",
      met_value: null,
      kcal_per_min: null,
      description: "운동 상세를 불러올 수 없습니다.",
      fallback: true,
    });
  }
  res.json(result);
});

export default router;
