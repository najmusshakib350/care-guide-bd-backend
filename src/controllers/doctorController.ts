import type { Request, Response, NextFunction } from "express";
import mongoose from "mongoose";

import Doctor from "../models/doctorModel.js";
import Patient from "../models/patientModel.js";
import { AppError } from "../utils/appError.js";
import { catchAsync } from "../utils/catchAsync.js";

export const createDoctor = catchAsync(
  async (req: Request, res: Response, next: NextFunction) => {
    const { name, specialization, hospital, phone, email } = req.body;

    const existingDoctor = await Doctor.findOne({
      email,
    });

    if (existingDoctor) {
      return next(new AppError("A doctor with this email already exists", 409));
    }

    const doctor = await Doctor.create({
      name,
      specialization,
      hospital,
      phone,
      email,
    });

    res.status(201).json({
      success: true,
      message: "Doctor created successfully",
      data: doctor,
    });
  },
);

export const getAllDoctors = catchAsync(
  async (req: Request, res: Response, next: NextFunction) => {
    const { search, hospital, date, page, limit } = req.query as unknown as {
      search?: string;
      hospital?: string;
      date?: Date;
      page: number;
      limit: number;
    };

    const currentPage = page || 1;
    const currentLimit = limit || 10;

    const skip = (currentPage - 1) * currentLimit;

    const filter: Record<string, unknown> = {};

    // ==============================
    // Search
    // ==============================

    if (search) {
      filter.$or = [
        {
          name: {
            $regex: search,
            $options: "i",
          },
        },
        {
          specialization: {
            $regex: search,
            $options: "i",
          },
        },
      ];
    }

    // ==============================
    // Hospital filter
    // ==============================

    if (hospital) {
      filter.hospital = {
        $regex: hospital,
        $options: "i",
      };
    }

    // ==============================
    // Date filter
    // ==============================

    if (date) {
      const startOfDay = new Date(date);
      startOfDay.setHours(0, 0, 0, 0);

      const endOfDay = new Date(date);
      endOfDay.setHours(23, 59, 59, 999);

      filter.createdAt = {
        $gte: startOfDay,
        $lte: endOfDay,
      };
    }

    const [doctors, totalCount] = await Promise.all([
      Doctor.find(filter)
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(currentLimit),

      Doctor.countDocuments(filter),
    ]);

    const totalPages = Math.ceil(totalCount / currentLimit);

    res.status(200).json({
      success: true,
      data: doctors,
      pagination: {
        page: currentPage,
        limit: currentLimit,
        totalCount,
        totalPages,
      },
    });
  },
);

export const getDoctorPatients = catchAsync(
  async (
    req: Request<{ doctorId: string }>,
    res: Response,
    next: NextFunction,
  ) => {
    const { doctorId } = req.params;

    if (!mongoose.Types.ObjectId.isValid(doctorId)) {
      return next(new AppError("Invalid doctor ID", 400));
    }

    const doctor = await Doctor.findById(doctorId);

    if (!doctor) {
      return next(new AppError("Doctor not found", 404));
    }

    const patients = await Patient.find({
      doctorId,
    }).sort({ date: -1 });

    res.status(200).json({
      success: true,
      data: patients,
    });
  },
);

export const addPatientToDoctor = catchAsync(
  async (
    req: Request<{ doctorId: string }>,
    res: Response,
    next: NextFunction,
  ) => {
    const { doctorId } = req.params;

    if (!mongoose.Types.ObjectId.isValid(doctorId)) {
      return next(new AppError("Invalid doctor ID", 400));
    }

    const doctor = await Doctor.findById(doctorId);

    if (!doctor) {
      return next(new AppError("Doctor not found", 404));
    }

    const { name, age, condition, date } = req.body;

    const patient = await Patient.create({
      name,
      age,
      condition,
      date,
      doctorId: doctor._id,
    });

    res.status(201).json({
      success: true,
      message: "Patient added successfully",
      data: patient,
    });
  },
);

export const deletePatientFromDoctor = catchAsync(
  async (
    req: Request<{
      doctorId: string;
      patientId: string;
    }>,
    res: Response,
    next: NextFunction,
  ) => {
    const { doctorId, patientId } = req.params;

    if (
      !mongoose.Types.ObjectId.isValid(doctorId) ||
      !mongoose.Types.ObjectId.isValid(patientId)
    ) {
      return next(new AppError("Invalid doctor or patient ID", 400));
    }

    const doctor = await Doctor.findById(doctorId);

    if (!doctor) {
      return next(new AppError("Doctor not found", 404));
    }

    const patient = await Patient.findOneAndDelete({
      _id: patientId,
      doctorId,
    });

    if (!patient) {
      return next(new AppError("Patient not found under this doctor", 404));
    }

    res.status(200).json({
      success: true,
      message: "Patient deleted successfully",
    });
  },
);
