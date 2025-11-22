import bcrypt from "bcrypt";
import prisma from "../prismaClient.js";

export const register = async (req, res) => {
  try {
    const {
      email,
      password,
      username,
      gender,
      birth_date,
      height,
      weight
    } = req.body;

    console.log("📥 회원가입 요청 데이터:", req.body);

    if (!email || !password) {
      return res.status(400).json({ message: "email과 password는 필수입니다." });
    }

    const exist = await prisma.users.findUnique({ where: { email } });

    if (exist) {
      return res.status(400).json({ message: "이미 존재하는 이메일입니다." });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    // 🔥 gender 변환 (프론트 → DB ENUM)
    let genderEnum = "O"; // 기본값
    if (gender === "male") genderEnum = "M";
    if (gender === "female") genderEnum = "F";

    const user = await prisma.users.create({
      data: {
        email,
        password: hashedPassword,
        username,
        gender: genderEnum,  // 🔥 변환된 ENUM 값 넣기
        birth_date: birth_date ? new Date(birth_date) : null,
        height: height ? Number(height) : null,
        weight: weight ? Number(weight) : null
      }
    });

    console.log("🎉 회원가입 성공:", user);

    return res.status(201).json({
      message: "회원가입 성공!",
      userId: user.user_id
    });

  } catch (err) {
    console.error("🔥 Register Error:", err);
    return res.status(500).json({ error: "서버 오류" });
  }
};
