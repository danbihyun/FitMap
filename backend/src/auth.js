import express from "express";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import prisma from "./prismaClient.js";
import authMiddleware from "./middleware/authMiddleware.js";

const router = express.Router();

console.log("🔥 Prisma models:", Object.keys(prisma));

// ----------------------
// 회원가입
// ----------------------
router.post("/register", async (req, res) => {
  const { email, password, username } = req.body;

  try {
    // 이미 존재하는 이메일인지 확인
    const existingUser = await prisma.users.findUnique({
      where: { email },
    });

    if (existingUser) {
      return res.status(400).json({ message: "이미 존재하는 이메일입니다." });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = await prisma.users.create({
      data: { email, password: hashedPassword, username },
    });

    res.status(201).json({
      message: "회원가입 성공!",
      userId: newUser.user_id,
    });

  } catch (err) {
    console.error("Register Error:", err);
    res.status(500).json({ message: "서버 오류" });
  }
});


// ----------------------
// 로그인
// ----------------------
router.post("/login", async (req, res) => {
  const { email, password } = req.body;

  try {
    // 이메일로 유저 찾기
    const user = await prisma.users.findUnique({
      where: { email },
    });

    if (!user) {
      return res.status(400).json({ message: "존재하지 않는 이메일입니다." });
    }

    // 비밀번호 비교
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: "비밀번호가 틀립니다." });
    }

    // 토큰 발급
    const token = jwt.sign(
      { userId: user.user_id },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    res.json({ message: "로그인 성공!", token });

  } catch (err) {
    console.error("Login Error:", err);
    res.status(500).json({ message: "서버 오류" });
  }
});


export default router;


// ----------------------
// 로그인 유저 정보 조회 (토큰 필요)
// ----------------------

router.get("/me", authMiddleware, async (req, res) => {
  try {
    const user = await prisma.users.findUnique({
      where: { user_id: req.user.userId },
      select: {
        user_id: true,
        email: true,
        username: true,
        created_at: true
      }
    });

    res.json({ message: "내 정보 조회 성공!", user });

  } catch (err) {
    console.error("Me Error:", err);
    res.status(500).json({ message: "서버 오류" });
  }
});
