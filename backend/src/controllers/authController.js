import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

// 나중에 DB 연결될 때 Prisma 가져옴
// import prisma from "../config/prismaClient.js";

export const register = async (req, res) => {
  try {
    const { email, password, username } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: "email과 password는 필수입니다." });
    }

    // 비밀번호 암호화
    const hashedPassword = await bcrypt.hash(password, 10);

    // 나중에 DB 있어야 저장 가능
    // const user = await prisma.users.create({
    //   data: { email, password: hashedPassword, username },
    // });

    return res.status(201).json({
      message: "회원가입 로직 OK (DB 연결되면 저장됨)",
      email,
      username,
    });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
};

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // DB 없어서 로그인 로직 스킵
    return res.status(200).json({
      message: "로그인 로직 OK (DB 연결되면 이메일/비번 검사됨)",
    });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
};
