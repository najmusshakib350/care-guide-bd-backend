import express from "express";
import cors from "cors";
import helmet from "helmet";
import rateLimit from "express-rate-limit";

import { errorMiddleware } from "./middleware/errorMiddleware.js";

import authRoutes from "./routes/authRoutes.js";
import doctorRoutes from "./routes/doctorRoutes.js";
import patientRoutes from "./routes/patientRoutes.js";
import statsRoutes from "./routes/statsRoutes.js";

const app = express();

// ==============================
// Security Middlewares
// ==============================

// 1. Security HTTP Headers
app.use(helmet());

// 2. CORS
app.use(
  cors({
    origin: process.env.FRONTEND_URL || "http://localhost:3000",
    credentials: true,
  }),
);

// 3. Rate Limiting
const globalLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  limit: 100,
  standardHeaders: "draft-7",
  legacyHeaders: false,
  message: {
    success: false,
    status: "fail",
    message: "Too many requests. Please try again later.",
  },
});

app.use(globalLimiter);

// 4. JSON Body Size Limit
app.use(
  express.json({
    limit: "10kb",
  }),
);

// ==============================
// Base Route
// ==============================

app.get("/", (_req, res) => {
  res.status(200).json({
    success: true,
    message: "Doctor Tracker API is running",
  });
});

// ==============================
// API Routes
// ==============================

app.use("/api/v1/auth", authRoutes);
app.use("/api/v1/doctors", doctorRoutes);
app.use("/api/v1/patients", patientRoutes);
app.use("/api/v1/stats", statsRoutes);

// ==============================
// Global Error Handler
// ==============================

app.use(errorMiddleware);

export default app;
