import express from "express";
import {
  subscribeToService,
  getMySubscriptions,
  cancelSubscription,
} from "../controllers/subscription.controller.js";
import { protect } from "../middleware/auth.middleware.js";

const router = express.Router();

// All subscription routes require the user to be authenticated
router.use(protect);

router.route("/").post(subscribeToService);
router.route("/my").get(getMySubscriptions);
router.route("/:id").delete(cancelSubscription);

export default router;
