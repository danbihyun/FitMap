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

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const publicDir = path.resolve(__dirname, "../public");

app.use(cors());
app.use(express.json());
app.use(express.static(publicDir));

app.use('/api/facilities', facilitiesRouter)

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

// 추천 갱신 스케줄러 시작 (매일 새벽 3시 자동 실행)
startScheduler();

// SPA fallback - API 요청이 아닌 경우만 index.html 반환
app.get("*", (req, res) => {
  // API 요청은 제외
  if (req.path.startsWith("/api") || req.path.startsWith("/auth") || req.path.startsWith("/weather")) {
    return res.status(404).json({ error: "Not Found" });
  }
  res.sendFile(path.join(publicDir, "index.html"));
});

app.use(errorHandler);

export default app;

