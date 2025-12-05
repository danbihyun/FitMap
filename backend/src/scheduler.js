import cron from 'node-cron';
import { PrismaClient } from '@prisma/client';
import { spawn } from 'child_process';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const prisma = new PrismaClient();

// Python 추천 스크립트 실행 함수
async function runPythonRecommendation(userId) {
  const pythonScript = path.join(__dirname, "../python/recommand.py");
  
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
      if (code !== 0) {
        return reject(new Error(`Python script failed: ${errorData}`));
      }

      try {
        const lines = outputData.split("\n");
        let preference = [], intensity = [], balance = [], hybrid = [], random = [];
        let currentCategory = null;

        for (const line of lines) {
          const trimmed = line.trim();
          
          if (trimmed.includes("=== [선호도] ===")) currentCategory = "preference";
          else if (trimmed.includes("=== [난이도] ===")) currentCategory = "intensity";
          else if (trimmed.includes("=== [밸런스] ===")) currentCategory = "balance";
          else if (trimmed.includes("=== [하이브리드] ===")) currentCategory = "hybrid";
          else if (trimmed.includes("=== [랜덤] ===")) currentCategory = "random";
          else if (trimmed.startsWith("[") && trimmed.endsWith("]") && currentCategory) {
            const items = trimmed
              .slice(1, -1)
              .split("',")
              .map(item => item.trim().replace(/^['"]|['"]$/g, ""))
              .filter(item => item.length > 0);
            
            if (currentCategory === "preference") preference = items;
            else if (currentCategory === "intensity") intensity = items;
            else if (currentCategory === "balance") balance = items;
            else if (currentCategory === "hybrid") hybrid = items;
            else if (currentCategory === "random") random = items;
          }
        }

        resolve({ preference, intensity, balance, hybrid, random });
      } catch (error) {
        reject(error);
      }
    });
  });
}

// 모든 사용자의 추천 갱신
async function refreshAllRecommendations() {
  console.log(`[${new Date().toISOString()}] Starting daily recommendation refresh...`);
  
  try {
    // 모든 활성 사용자 조회 (최근 30일 이내 활동 기록이 있는 사용자)
    const activeUsers = await prisma.users.findMany({
      where: {
        workout_log: {
          some: {
            log_date: {
              gte: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000) // 30일 전
            }
          }
        }
      },
      select: { user_id: true, username: true }
    });

    console.log(`Found ${activeUsers.length} active users to refresh`);

    let successCount = 0;
    let failCount = 0;

    for (const user of activeUsers) {
      try {
        console.log(`Refreshing recommendations for user ${user.user_id} (${user.username})...`);
        
        const recommendations = await runPythonRecommendation(user.user_id);
        
        await prisma.workout_recommendation_cache.upsert({
          where: { user_id: user.user_id },
          update: {
            preference: recommendations.preference,
            intensity: recommendations.intensity,
            balance: recommendations.balance,
            hybrid: recommendations.hybrid,
            random: recommendations.random,
            updated_at: new Date()
          },
          create: {
            user_id: user.user_id,
            preference: recommendations.preference,
            intensity: recommendations.intensity,
            balance: recommendations.balance,
            hybrid: recommendations.hybrid,
            random: recommendations.random
          }
        });

        successCount++;
        console.log(`✓ User ${user.user_id} completed`);
        
      } catch (error) {
        failCount++;
        console.error(`✗ User ${user.user_id} failed:`, error.message);
      }
    }

    console.log(`[${new Date().toISOString()}] Daily refresh completed: ${successCount} success, ${failCount} failed`);
    
  } catch (error) {
    console.error('Daily refresh error:', error);
  }
}

// 스케줄러 설정
export function startScheduler() {
  // 매일 새벽 3시에 모든 사용자 추천 갱신
  cron.schedule('0 3 * * *', refreshAllRecommendations, {
    timezone: "Asia/Seoul"
  });

  console.log('Recommendation scheduler started (runs daily at 3:00 AM KST)');
}

// 즉시 실행 함수 (테스트용)
export { refreshAllRecommendations };
