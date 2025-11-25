import asyncHandler from "../utils/asyncHandler.js";
import {
  authenticateUser,
  registerUser,
} from "../services/authService.js";
import {
  validateLoginPayload,
  validateRegisterPayload,
} from "../validators/authValidator.js";

// ----------------------
// 회원가입
// ----------------------
export const register = asyncHandler(async (req, res) => {
  validateRegisterPayload(req.body);
  const user = await registerUser(req.body);

  res.status(201).json({
    message: "회원가입 성공!",
    userId: user.user_id,
  });
});

// ----------------------
// 로그인
// ----------------------
export const login = asyncHandler(async (req, res) => {
  const { email, password } = validateLoginPayload(req.body);
  const user = await authenticateUser(email, password);

  res.json({
    message: "로그인 성공!",
    userId: user.user_id,
  });
});
