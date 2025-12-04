import { prisma } from "../prismaClient.js";
import bcrypt from "bcrypt";

// 회원정보 조회
export async function fetchUserInfo(userId) {
  const user = await prisma.users.findUnique({
    where: { user_id: userId },
    select: {
      user_id: true,
      email: true,
      username: true,
      gender: true,
      birth_date: true,
      height: true,
      weight: true,
      created_at: true,
    },
  });

  if (!user) {
    throw new Error("사용자를 찾을 수 없습니다.");
  }

  return user;
}

// 회원정보 수정
export async function modifyUserInfo(userId, updateData) {
  const dataToUpdate = {};

  if (updateData.username !== undefined) {
    dataToUpdate.username = updateData.username;
  }

  if (updateData.password) {
    // 비밀번호 암호화
    const hashedPassword = await bcrypt.hash(updateData.password, 10);
    dataToUpdate.password = hashedPassword;
  }

  if (updateData.height !== undefined) {
    dataToUpdate.height = updateData.height;
  }

  if (updateData.weight !== undefined) {
    dataToUpdate.weight = updateData.weight;
  }

  if (updateData.gender !== undefined) {
    dataToUpdate.gender = updateData.gender;
  }

  if (updateData.birth_date !== undefined) {
    dataToUpdate.birth_date = updateData.birth_date;
  }

  dataToUpdate.updated_at = new Date();

  await prisma.users.update({
    where: { user_id: userId },
    data: dataToUpdate,
  });

  return { message: "회원정보가 수정되었습니다." };
}

// 회원 탈퇴
export async function removeUser(userId) {
  // Cascade 설정이 되어있어서 관련 데이터도 자동 삭제됨
  await prisma.users.delete({
    where: { user_id: userId },
  });

  return { message: "회원이 탈퇴되었습니다." };
}
