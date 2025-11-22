import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import prisma from "../prismaClient.js";

// 회원가입
export const register = async (req, res) => {
  try {
    const { email, password, username } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: "email과 password는 필수입니다." });
    }

    // 이미 존재?
    const exist = await prisma.users.findUnique({ where: { email } });
    if (exist) {
      return res.status(400).json({ message: "이미 존재하는 이메일입니다." });
    }

    const hashed = await bcrypt.hash(password, 10);

    const user = await prisma.users.create({
      data: { email, password: hashed, username },
    });

    return res.status(201).json({
      message: "회원가입 성공!",
      userId: user.user_id,
    });
  } catch (err) {
    console.error("Register Error:", err);
    return res.status(500).json({ error: "서버 오류" });
  }
};

// 로그인
export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await prisma.users.findUnique({ where: { email } });
    if (!user) {
      return res.status(400).json({ message: "존재하지 않는 이메일입니다." });
    }

    const ok = await bcrypt.compare(password, user.password);
    if (!ok) {
      return res.status(400).json({ message: "비밀번호가 틀렸습니다." });
    }

    const token = jwt.sign(
      { userId: user.user_id },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    return res.status(200).json({
      message: "로그인 성공",
      token,
    });
  } catch (err) {
    console.error("Login Error:", err);
    return res.status(500).json({ error: "서버 오류" });
  }
};
