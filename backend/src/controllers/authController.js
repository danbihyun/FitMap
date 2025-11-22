import bcrypt from "bcrypt";
import prisma from "../prismaClient.js";

// ----------------------
// 회원가입
// ----------------------
export const register = async (req, res) => {
  try {
    console.log("📥 회원가입 요청 데이터:", req.body);

    const {
      email,
      password,
      username,
      gender,
      birth_date,
      height,
      weight,
    } = req.body;

    // 필수 체크
    if (!email || !password) {
      return res
        .status(400)
        .json({ message: "email과 password는 필수입니다." });
    }

    // 중복 체크
    const exist = await prisma.users.findUnique({ where: { email } });
    if (exist) {
      return res.status(400).json({ message: "이미 존재하는 이메일입니다." });
    }

    // 비밀번호 해시
    const hashedPassword = await bcrypt.hash(password, 10);

    // gender 필드 변환
    const genderMap = { male: "M", female: "F" };

    const user = await prisma.users.create({
      data: {
        email,
        password: hashedPassword,
        username,
        gender: genderMap[gender] || "O",
        birth_date: birth_date ? new Date(birth_date) : null,
        height: height ? Number(height) : null,
        weight: weight ? Number(weight) : null,
      },
    });

    return res.status(201).json({
      message: "회원가입 성공!",
      userId: user.user_id,
    });
  } catch (err) {
    console.error("🔥 Register Error:", err);
    return res.status(500).json({ error: "서버 오류" });
  }
};

// ----------------------
// 로그인
// ----------------------
export const login = async (req, res) => {
  try {
    console.log("📥 로그인 요청 데이터:", req.body);

    const { email, password } = req.body;

    const user = await prisma.users.findUnique({
      where: { email },
    });

    if (!user) {
      return res.status(400).json({ message: "존재하지 않는 이메일입니다." });
    }

    const ok = await bcrypt.compare(password, user.password);
    if (!ok) {
      return res.status(400).json({ message: "비밀번호가 올바르지 않습니다." });
    }

    return res.json({
      message: "로그인 성공!",
      userId: user.user_id,
    });
  } catch (err) {
    console.error("🔥 Login Error:", err);
    return res.status(500).json({ error: "서버 오류" });
  }
};
