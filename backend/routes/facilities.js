import express from "express";
import { getAllFacilities } from "../controllers/facilitiesController.js";

const router = express.Router();

router.get("/all", getAllFacilities);

export default router;
