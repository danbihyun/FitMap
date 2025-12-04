import express from "express";
import { getGoal, upsertGoal } from "../controllers/goalController.js";

const router = express.Router();

router.get("/", getGoal);
router.post("/", upsertGoal);

export default router;
