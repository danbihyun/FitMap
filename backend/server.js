import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import path from "path";
import { fileURLToPath } from "url";

// 라우터
import authRoutes from "./src/routes/auth.js";
import weatherRouter from "./src/routes/weather.js";
import facilitiesRouter from "./src/routes/facilities.js";

dotenv.config();

// Express 앱 생성
const app = express();
app.use(cors());
app.use(express.json());

// ----------------------------
// ⭐ 정적 파일 제공 설정
// ----------------------------
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// public 폴더를 정적 파일 폴더로 지정
app.use(express.static(path.join(__dirname, "public")));

// ----------------------------
// ⭐ 라우터 등록
// ----------------------------

// 날씨 API
app.use("/weather", weatherRouter);

// 공공 체육시설 API
app.use("/facilities", facilitiesRouter);

// 인증
app.use("/auth", authRoutes);

// ----------------------------
// ⭐ 기본 라우트 (선택)
// http://localhost:3000/ 접속 시 index.html 자동 로드
// ----------------------------
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

// ----------------------------
// ⭐ 서버 실행
// ----------------------------
app.listen(3000, () => {
  console.log("🚀 Server running on port 3000");
});
