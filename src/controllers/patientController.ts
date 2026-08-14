import type { Request, Response, NextFunction } from "express";
import mongoose from "mongoose";

import Patient from "../models/patientModel.js";
import { AppError } from "../utils/appError.js";
import { catchAsync } from "../utils/catchAsync.js";

export const getAllPatients = catchAsync(
  async (req: Request, res: Response, next: NextFunction) => {
    const {
      search,
      condition,
      date,
      page = 1,
      limit = 10,
    } = req.query as unknown as {
      search?: string;
      condition?: string;
      date?: Date;
      page: number;
      limit: number;
    };

    const currentPage = page;
    const currentLimit = limit;

    const skip = (currentPage - 1) * currentLimit;

    const filter: Record<string, unknown> = {};

    // ==========================================
    // Search by patient name
    // ==========================================

    if (search) {
      filter.name = {
        $regex: search,
        $options: "i",
      };
    }

    // ==========================================
    // Condition filter
    // ==========================================

    if (condition) {
      filter.condition = {
        $regex: condition,
        $options: "i",
      };
    }

    // ==========================================
    // Date filter
    // ==========================================

    if (date) {
      const startOfDay = new Date(date);

      startOfDay.setHours(0, 0, 0, 0);

      const endOfDay = new Date(date);

      endOfDay.setHours(23, 59, 59, 999);

      filter.date = {
        $gte: startOfDay,
        $lte: endOfDay,
      };
    }

    // ==========================================
    // Database query
    // ==========================================

    const [patients, totalCount] = await Promise.all([
      Patient.find(filter)
        .populate("doctorId", "name specialization hospital")
        .sort({ date: -1 })
        .skip(skip)
        .limit(currentLimit),

      Patient.countDocuments(filter),
    ]);

    const totalPages = Math.ceil(totalCount / currentLimit);

    res.status(200).json({
      success: true,
      data: patients,
      pagination: {
        page: currentPage,
        limit: currentLimit,
        totalCount,
        totalPages,
      },
    });
  },
);

export const updatePatient = catchAsync(
  async (
    req: Request<{ patientId: string }>,
    res: Response,
    next: NextFunction,
  ) => {
    const { patientId } = req.params;

    if (!mongoose.Types.ObjectId.isValid(patientId)) {
      throw new AppError("Invalid patient ID", 400);
    }

    const patient = await Patient.findByIdAndUpdate(
      patientId,
      {
        $set: req.body,
      },
      {
        new: true,
        runValidators: true,
      },
    ).populate("doctorId", "name specialization hospital");

    if (!patient) {
      throw new AppError("Patient not found", 404);
    }

    res.status(200).json({
      success: true,
      message: "Patient updated successfully",
      data: patient,
    });
  },
);

export const deletePatient = catchAsync(
  async (
    req: Request<{ patientId: string }>,
    res: Response,
    next: NextFunction,
  ) => {
    const { patientId } = req.params;

    if (!mongoose.Types.ObjectId.isValid(patientId)) {
      throw new AppError("Invalid patient ID", 400);
    }

    const patient = await Patient.findByIdAndDelete(patientId);

    if (!patient) {
      throw new AppError("Patient not found", 404);
    }

    res.status(200).json({
      success: true,
      message: "Patient deleted successfully",
    });
  },
);
