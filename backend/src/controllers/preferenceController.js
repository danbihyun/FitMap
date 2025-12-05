import asyncHandler from "../utils/asyncHandler.js";
import { createUserPreferences } from "../services/preferenceService.js";

// ----------------------
// 회원가입 시 선호도 설정
// ----------------------
export const setUserPreference = asyncHandler(async (req, res) => {
  const { userId, workoutType } = req.body;

  console.log('받은 데이터:', { userId, workoutType, body: req.body });

  if (!userId || !workoutType) {
    return res.status(400).json({
      message: "userId와 workoutType은 필수입니다.",
    });
  }

  try {
    await createUserPreferences(userId, workoutType);

    res.status(201).json({
      message: "선호도가 성공적으로 저장되었습니다.",
    });
  } catch (error) {
    console.error('선호도 저장 에러:', error);
    res.status(500).json({
      message: "선호도 저장에 실패했습니다.",
      error: error.message
    });
  }
});
