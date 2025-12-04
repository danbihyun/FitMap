import asyncHandler from "../utils/asyncHandler.js";
import { createUserPreferences } from "../services/preferenceService.js";

// ----------------------
// 회원가입 시 선호도 설정
// ----------------------
export const setUserPreference = asyncHandler(async (req, res) => {
  const { userId, workoutType } = req.body;

  if (!userId || !workoutType) {
    return res.status(400).json({
      message: "userId와 workoutType은 필수입니다.",
    });
  }

  await createUserPreferences(userId, workoutType);

  res.status(201).json({
    message: "선호도가 성공적으로 저장되었습니다.",
  });
});
