import express from "express";
import cors from "cors";
import authRoutes from "./routes/auth.js";

const app = express();

app.use(cors());
app.use(express.json());

// 기본 테스트 라우트
app.get("/", (req, res) => {
  res.send("Server is running!");
});

// 실제 API 라우트
app.use("/auth", authRoutes);

export default app;
