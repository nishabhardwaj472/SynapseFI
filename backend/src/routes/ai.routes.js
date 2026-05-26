import express from "express";
import {
  recommendApis,
  getRecommendationHistory,
} from "../controllers/ai.controller.js";
import { protect } from "../middleware/auth.middleware.js";

const router = express.Router();

// Require authentication for all AI routes
router.use(protect);

router.post("/recommend", recommendApis);
router.get("/history", getRecommendationHistory);

export default router;
