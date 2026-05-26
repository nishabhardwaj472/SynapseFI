import express from "express";
import {
  getServices,
  getServiceById,
  getServicesByCategory,
  createService,
  updateService,
  deleteService,
} from "../controllers/apiService.controller.js";
import { protect, admin } from "../middleware/auth.middleware.js";

const router = express.Router();

// Public routes for browsing the catalog
router.route("/").get(getServices);
router.route("/:id").get(getServiceById);
router.route("/category/:category").get(getServicesByCategory);

// Admin-only routes for catalog management
router.route("/").post(protect, admin, createService);
router.route("/:id").put(protect, admin, updateService).delete(protect, admin, deleteService);

export default router;
