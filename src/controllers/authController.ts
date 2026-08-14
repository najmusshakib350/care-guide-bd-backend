import type { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import User from "../models/userModel.js";
import { AppError } from "../utils/appError.js";
import { catchAsync } from "../utils/catchAsync.js";

const generateToken = (userId: string, role: "ADMIN") => {
  const secret = process.env.JWT_SECRET;

  if (!secret) {
    throw new Error("JWT_SECRET is not configured");
  }

  const expiresIn = (process.env.JWT_EXPIRES_IN || "7d") as NonNullable<
    jwt.SignOptions["expiresIn"]
  >;

  return jwt.sign(
    {
      userId,
      role,
    },
    secret,
    {
      expiresIn,
    },
  );
};

// ==========================================
// Register Admin
// ==========================================

export const registerAdmin = catchAsync(
  async (req: Request, res: Response, next: NextFunction) => {
    const { name, email, password } = req.body;

    // Check existing user
    const existingUser = await User.findOne({ email });

    if (existingUser) {
      return next(new AppError("User with this email already exists", 409));
    }

    // Create admin
    const user = await User.create({
      name,
      email,
      password,
      role: "ADMIN",
    });

    // Generate JWT
    const token = generateToken(user._id.toString(), user.role);

    res.status(201).json({
      success: true,
      message: "Admin registered successfully",
      data: {
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
          role: user.role,
        },
        token,
      },
    });
  },
);

// ==========================================
// Login Admin
// ==========================================

export const loginAdmin = catchAsync(
  async (req: Request, res: Response, next: NextFunction) => {
    const { email, password } = req.body;

    // password has select:false
    const user = await User.findOne({ email }).select("+password");

    if (!user) {
      return next(new AppError("Invalid email or password", 401));
    }

    // Compare password
    const isPasswordValid = await user.comparePassword(password);

    if (!isPasswordValid) {
      return next(new AppError("Invalid email or password", 401));
    }

    // Generate JWT
    const token = generateToken(user._id.toString(), user.role);

    res.status(200).json({
      success: true,
      message: "Login successful",
      data: {
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
          role: user.role,
        },
        token,
      },
    });
  },
);
