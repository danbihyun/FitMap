import express from "express";
import { getDayWorkout, createWorkout, updateWorkout, deleteWorkout } from "../controllers/workoutController.js";

const router = express.Router();

router.get("/day", getDayWorkout);
router.post("/", createWorkout);
router.put("/:id", updateWorkout);
router.delete("/:id", deleteWorkout);

export default router;
