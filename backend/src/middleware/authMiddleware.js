import jwt from "jsonwebtoken";

export default function authMiddleware(req, res, next) {
  console.log("🔥 [middleware] Authorization:", req.headers.authorization);

  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ message: "토큰이 없습니다." });
  }

  const token = authHeader.split(" ")[1];
  console.log("🔥 [middleware] TOKEN:", token);

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    console.log("🔥 [middleware] DECODED:", decoded);

    req.user = decoded;
    next();
  } catch (err) {
    console.error("JWT Error:", err);
    return res.status(401).json({ message: "토큰이 유효하지 않습니다." });
  }
}
