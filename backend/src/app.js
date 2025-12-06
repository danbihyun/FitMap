import express from "express";
import cors from "cors";
import path from "path";
import { fileURLToPath } from "url";

import authRoutes from "./routes/auth.js";
import userRouter from "./routes/user.js";
import preferenceRouter from "./routes/preference.js";
import weatherRouter from "./routes/weather.js";
import facilitiesRouter from "./routes/facilities.js";
import chatRouter from "./routes/chat.js";
import exerciseRouter from "./routes/exercise.js";
import stretchRouter from "./routes/stretch.js";
import musicRouter from "./routes/music.js";
import findAccountRouter from "./routes/findAccount.js";
import calendarRouter from "./routes/calendar.js";
import recommendRouter from "./routes/recommend.js";
import { startScheduler } from "./scheduler.js";
import errorHandler from "./middleware/errorHandler.js";


const app = express();

app.use(cors());
app.use(express.json());

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const publicDir = path.resolve(__dirname, "../public");

// API routes first
app.use("/auth", authRoutes);
app.use("/api/user", userRouter);
app.use("/api/preference", preferenceRouter);
app.use("/weather", weatherRouter);
app.use("/api/facilities", facilitiesRouter);
app.use("/api/chat", chatRouter);
app.use("/api/exercise", exerciseRouter);
app.use("/api/stretch", stretchRouter);
app.use("/api/music", musicRouter);
app.use("/api", findAccountRouter);
app.use("/api", calendarRouter);
app.use("/api/recommend", recommendRouter);

// Static files with explicit MIME types
app.use(express.static(publicDir, {
  setHeaders: (res, filePath) => {
    if (filePath.endsWith('.js')) {
      res.setHeader('Content-Type', 'application/javascript');
    } else if (filePath.endsWith('.css')) {
      res.setHeader('Content-Type', 'text/css');
    }
  }
}));

// SPA fallback - 정적 파일이 아닌 경우에만 index.html 반환
app.get('*', (req, res, next) => {
  // 정적 파일 요청은 건너뜀
  if (req.path.startsWith('/assets/') || 
      req.path.startsWith('/images/') || 
      req.path.startsWith('/src/') ||
      req.path.includes('.')) {
    return next();
  }
  res.sendFile(path.join(publicDir, 'index.html'));
});

// 추천 갱신 스케줄러 시작 (매일 새벽 3시 자동 실행)
startScheduler();

app.use(errorHandler);

export default app;

