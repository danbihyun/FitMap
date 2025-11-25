export default function errorHandler(err, req, res, next) {
  const status = err.status || 500;
  const message = err.message || "서버 오류";

  console.error("🔥 Error:", {
    message: err.message,
    stack: err.stack,
  });

  res.status(status).json({ message });
}

