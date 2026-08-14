import { Router } from "express";

import { getDashboardStats } from "../controllers/statsController.js";

import { protect } from "../middleware/authMiddleware.js";

const router = Router();

router.get("/", protect, getDashboardStats);

export default router;
