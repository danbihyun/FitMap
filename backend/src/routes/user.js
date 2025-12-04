import express from "express";
import {
  getUserInfo,
  updateUserInfo,
  deleteUser,
} from "../controllers/userController.js";

const router = express.Router();

// 회원정보 조회
router.get("/:userId", getUserInfo);

// 회원정보 수정
router.put("/:userId", updateUserInfo);

// 회원 탈퇴
router.delete("/:userId", deleteUser);

export default router;
