import bcrypt from "bcrypt";
import { prisma } from "../prismaClient.js";

const GENDER_MAP = {
  male: "M",
  female: "F",
};

export async function registerUser(payload) {
  const {
    email,
    password,
    username,
    gender,
    birth_date: birthDate,
    height,
    weight,
  } = payload;

  const existingUser = await prisma.users.findUnique({ where: { email } });
  if (existingUser) {
    const error = new Error("이미 존재하는 이메일입니다.");
    error.status = 400;
    throw error;
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  const user = await prisma.users.create({
    data: {
      email,
      password: hashedPassword,
      username,
      gender: GENDER_MAP[gender] || "O",
      birth_date: birthDate ? new Date(birthDate) : null,
      height: height ? Number(height) : null,
      weight: weight ? Number(weight) : null,
    },
  });

  return user;
}

export async function authenticateUser(email, password) {
  const user = await prisma.users.findUnique({ where: { email } });

  if (!user) {
    const error = new Error("아이디 혹은 비밀번호를 확인해주세요.");
    error.status = 401;
    throw error;
  }

  const isPasswordValid = await bcrypt.compare(password, user.password);

  if (!isPasswordValid) {
    const error = new Error("아이디 혹은 비밀번호를 확인해주세요.");
    error.status = 401;
    throw error;
  }

  return user;
}

