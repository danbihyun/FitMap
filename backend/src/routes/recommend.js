import express from "express";
import { spawn } from "child_process";
import path from "path";
import { fileURLToPath } from 'url';
import { PrismaClient } from '@prisma/client';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const prisma = new PrismaClient();

const router = express.Router();

// 캐시된 추천 운동 조회 (빠른 응답)
router.get("/exercises", async (req, res) => {
  const { user_id } = req.query;

  if (!user_id) {
    return res.status(400).json({ error: "user_id is required" });
  }

  try {
    const userId = parseInt(user_id);
    
    // 1. 먼저 캐시에서 조회
    const cached = await prisma.workout_recommendation_cache.findUnique({
      where: { user_id: userId }
    });

    if (cached) {
      // 캐시가 있으면 즉시 반환
      console.log(`[${new Date().toISOString()}] Returning cached recommendations for user ${userId}`);
      return res.json({
        message: "recommendations ok (cached)",
        user_id: userId,
        cached_at: cached.updated_at,
        recommendations: {
          preference: cached.preference,
          intensity: cached.intensity,
          balance: cached.balance,
          hybrid: cached.hybrid,
          random: cached.random
        }
      });
    }

    // 2. 캐시가 없으면 Python 실행 (최초 1회만, 30초 정도 소요)
    console.log(`[${new Date().toISOString()}] No cache found, running Python for user ${userId}`);
    const recommendations = await runPythonRecommendation(userId);

    // 3. 결과를 캐시에 저장 (있으면 업데이트, 없으면 생성)
    await prisma.workout_recommendation_cache.upsert({
      where: { user_id: userId },
      update: {
        preference: recommendations.preference,
        intensity: recommendations.intensity,
        balance: recommendations.balance,
        hybrid: recommendations.hybrid,
        random: recommendations.random,
        updated_at: new Date()
      },
      create: {
        user_id: userId,
        preference: recommendations.preference,
        intensity: recommendations.intensity,
        balance: recommendations.balance,
        hybrid: recommendations.hybrid,
        random: recommendations.random
      }
    });

    res.json({
      message: "recommendations ok (fresh)",
      user_id: userId,
      recommendations
    });

  } catch (error) {
    console.error("Recommendation API Error:", error);
    res.status(500).json({ 
      error: "Failed to get recommendations",
      message: error.message 
    });
  }
});

// Python 추천 스크립트 실행 함수
async function runPythonRecommendation(userId) {
  const startTime = Date.now();
  const pythonScript = path.join(__dirname, "../../python/recommand.py");
  
  console.log(`Running Python script for user_id: ${userId}`);

  return new Promise((resolve, reject) => {
    const pythonProcess = spawn("python", [pythonScript, userId], {
      env: { ...process.env, PYTHONIOENCODING: "utf-8" },
    });

    let outputData = "";
    let errorData = "";

    pythonProcess.stdout.on("data", (data) => {
      outputData += data.toString("utf-8");
    });

    pythonProcess.stderr.on("data", (data) => {
      errorData += data.toString("utf-8");
    });

    pythonProcess.on("close", (code) => {
      const executionTime = Date.now() - startTime;
      console.log(`Python script finished with code: ${code} (took ${executionTime}ms)`);
      
      if (code !== 0) {
        console.error("Python script error:", errorData);
        return reject(new Error("Python script execution failed"));
      }

      try {
        // 출력에서 각 카테고리 파싱
        const lines = outputData.split("\n");
        
        let preference = [];
        let intensity = [];
        let balance = [];
        let hybrid = [];
        let random = [];

        let currentCategory = null;

        for (const line of lines) {
          const trimmed = line.trim();
          
          if (trimmed.includes("=== [선호도] ===")) {
            currentCategory = "preference";
          } else if (trimmed.includes("=== [난이도] ===")) {
            currentCategory = "intensity";
          } else if (trimmed.includes("=== [밸런스] ===")) {
            currentCategory = "balance";
          } else if (trimmed.includes("=== [하이브리드] ===")) {
            currentCategory = "hybrid";
          } else if (trimmed.includes("=== [랜덤] ===")) {
            currentCategory = "random";
          } else if (trimmed.startsWith("[") && trimmed.endsWith("]") && currentCategory) {
            // 배열 형태의 결과 파싱: ['항목1', '항목2', '항목3']
            const items = trimmed
              .slice(1, -1) // 양쪽 [] 제거
              .split("',") // ',' 기준으로 분할
              .map(item => {
                // 앞뒤 공백과 따옴표 제거
                return item.trim().replace(/^['"]|['"]$/g, "");
              })
              .filter(item => item.length > 0);
            
            if (currentCategory === "preference") preference = items;
            else if (currentCategory === "intensity") intensity = items;
            else if (currentCategory === "balance") balance = items;
            else if (currentCategory === "hybrid") hybrid = items;
            else if (currentCategory === "random") random = items;
          }
        }

        resolve({ preference, intensity, balance, hybrid, random });

      } catch (parseError) {
        console.error("Parse error:", parseError);
        reject(parseError);
      }
    });
  });
}

// 캐시 수동 갱신 엔드포인트 (관리자용 또는 사용자가 새로고침 버튼 클릭 시)
router.post("/refresh/:user_id", async (req, res) => {
  const { user_id } = req.params;

  if (!user_id) {
    return res.status(400).json({ error: "user_id is required" });
  }

  try {
    const userId = parseInt(user_id);
    console.log(`[${new Date().toISOString()}] Manual refresh requested for user ${userId}`);
    
    // Python 실행하여 새로운 추천 생성
    const recommendations = await runPythonRecommendation(userId);

    // 캐시 업데이트
    await prisma.workout_recommendation_cache.upsert({
      where: { user_id: userId },
      update: {
        preference: recommendations.preference,
        intensity: recommendations.intensity,
        balance: recommendations.balance,
        hybrid: recommendations.hybrid,
        random: recommendations.random,
        updated_at: new Date()
      },
      create: {
        user_id: userId,
        preference: recommendations.preference,
        intensity: recommendations.intensity,
        balance: recommendations.balance,
        hybrid: recommendations.hybrid,
        random: recommendations.random
      }
    });

    res.json({
      message: "recommendations refreshed",
      user_id: userId,
      recommendations
    });

  } catch (error) {
    console.error("Refresh API Error:", error);
    res.status(500).json({ 
      error: "Failed to refresh recommendations",
      message: error.message 
    });
  }
});

export default router;
