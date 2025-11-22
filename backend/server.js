import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";

import authRoutes from "./src/routes/auth.js";
import weatherRouter from "./src/routes/weather.js";
import facilitiesRouter from "./src/routes/facilities.js";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// 전역 에러 표시
process.on("uncaughtException", (err) => {
  console.error("🔥 Uncaught Exception:", err);
});
process.on("unhandledRejection", (err) => {
  console.error("🔥 Unhandled Rejection:", err);
});

// 정적파일
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
app.use(express.static(path.join(__dirname, "public")));

// 라우터
app.use("/auth", authRoutes);
app.use("/weather", weatherRouter);
app.use("/facilities", facilitiesRouter);

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

// 서버 실행
app.listen(3000, () => {
  console.log("🚀 Server running on port 3000");
});
