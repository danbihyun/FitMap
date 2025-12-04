import express from "express";
import { setUserPreference } from "../controllers/preferenceController.js";

const router = express.Router();

// 회원가입 시 선호도 저장
router.post("/set", setUserPreference);

export default router;
