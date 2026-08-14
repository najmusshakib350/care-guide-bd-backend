import type { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import { AppError } from "../utils/appError.js";

interface JwtPayload {
  userId: string;
  role: "ADMIN";
}

export interface AuthenticatedRequest extends Request {
  user?: JwtPayload;
}

export const protect = (
  req: AuthenticatedRequest,
  _res: Response,
  next: NextFunction,
) => {
  try {
    const authHeader = req.headers.authorization;

    // Check Authorization header
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return next(new AppError("Authentication token is required", 401));
    }

    // Extract token
    const token = authHeader.split(" ")[1];

    if (!token) {
      return next(new AppError("Authentication token is required", 401));
    }

    const secret = process.env.JWT_SECRET;

    if (!secret) {
      return next(new AppError("JWT_SECRET is not configured", 500));
    }

    // Verify JWT
    const decoded = jwt.verify(token, secret) as JwtPayload;

    // Attach decoded user to request
    req.user = decoded;

    next();
  } catch (error) {
    if (error instanceof jwt.TokenExpiredError) {
      return next(new AppError("Authentication token has expired", 401));
    }

    if (error instanceof jwt.JsonWebTokenError) {
      return next(new AppError("Invalid authentication token", 401));
    }

    next(error);
  }
};
