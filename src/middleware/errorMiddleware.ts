import type { ErrorRequestHandler } from "express";
import mongoose from "mongoose";
import { ZodError } from "zod";
import { AppError } from "../utils/appError.js";

export const errorMiddleware: ErrorRequestHandler = (err, _req, res, _next) => {
  console.error(err);

  // ==============================
  // AppError
  // ==============================
  if (err instanceof AppError) {
    return res.status(err.statusCode).json({
      success: false,
      status: err.status,
      message: err.message,
    });
  }

  // ==============================
  // Zod Error
  // ==============================
  if (err instanceof ZodError) {
    return res.status(400).json({
      success: false,
      status: "fail",
      message: "Validation failed",
      errors: err.issues.map((issue) => ({
        field: issue.path.join("."),
        message: issue.message,
      })),
    });
  }

  // ==============================
  // Mongoose Validation Error
  // ==============================
  if (err instanceof mongoose.Error.ValidationError) {
    const errors = Object.values(err.errors).map((error) => ({
      field: error.path,
      message: error.message,
    }));

    return res.status(400).json({
      success: false,
      status: "fail",
      message: "Mongoose validation failed",
      errors,
    });
  }

  // ==============================
  // Mongoose Cast Error
  // ==============================
  if (err instanceof mongoose.Error.CastError) {
    return res.status(400).json({
      success: false,
      status: "fail",
      message: `Invalid ${err.path}: ${err.value}`,
    });
  }

  // ==============================
  // MongoDB Duplicate Key Error
  // ==============================
  if (err && typeof err === "object" && "code" in err && err.code === 11000) {
    return res.status(409).json({
      success: false,
      status: "fail",
      message: "Duplicate field value",
    });
  }

  // ==============================
  // Unknown Error
  // ==============================
  return res.status(500).json({
    success: false,
    status: "error",
    message: "Internal server error",
  });
};
