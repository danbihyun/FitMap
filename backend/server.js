import dotenv from "dotenv";
import app from "./src/app.js";

dotenv.config();

// 전역 에러 표시
process.on("uncaughtException", (err) => {
  console.error("🔥 Uncaught Exception:", err);
});
process.on("unhandledRejection", (err) => {
  console.error("🔥 Unhandled Rejection:", err);
});

// 서버 실행
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
