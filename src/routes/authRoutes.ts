import { Router } from "express";
import { loginAdmin, registerAdmin } from "../controllers/authController.js";
import { validate } from "../middleware/validateMiddleware.js";
import { loginSchema, registerSchema } from "../validations/authValidation.js";

const router = Router();

// POST /api/v1/auth/register
router.post("/register", validate(registerSchema, "body"), registerAdmin);

// POST /api/v1/auth/login
router.post("/login", validate(loginSchema, "body"), loginAdmin);

export default router;
