import asyncHandler from "../utils/asyncHandler.js";
import {
  fetchUserInfo,
  modifyUserInfo,
  removeUser,
} from "../services/userService.js";

// 회원정보 조회
export const getUserInfo = asyncHandler(async (req, res) => {
  const { userId } = req.params;
  
  console.log("getUserInfo 호출됨, userId:", userId); // 디버깅

  const user = await fetchUserInfo(parseInt(userId));
  
  console.log("조회된 user 데이터:", user); // 디버깅

  res.json(user);
});

// 회원정보 수정
export const updateUserInfo = asyncHandler(async (req, res) => {
  const { userId } = req.params;
  const updateData = req.body;

  await modifyUserInfo(parseInt(userId), updateData);

  res.json({
    message: "회원정보가 수정되었습니다.",
  });
});

// 회원 탈퇴
export const deleteUser = asyncHandler(async (req, res) => {
  const { userId } = req.params;

  await removeUser(parseInt(userId));

  res.json({
    message: "회원이 탈퇴되었습니다.",
  });
});
