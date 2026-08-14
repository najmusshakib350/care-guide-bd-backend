import type { Request, Response, NextFunction } from "express";

import Doctor from "../models/doctorModel.js";
import Patient from "../models/patientModel.js";

import { catchAsync } from "../utils/catchAsync.js";

export const getDashboardStats = catchAsync(
  async (_req: Request, res: Response, next: NextFunction) => {
    // ==========================================
    // 1. Total Doctors
    // ==========================================

    const totalDoctorsPromise = Doctor.countDocuments();

    // ==========================================
    // 2. Total Patients
    // ==========================================

    const totalPatientsPromise = Patient.countDocuments();

    // ==========================================
    // 3. Patients per Doctor
    // ==========================================

    const patientsPerDoctorPromise = Patient.aggregate([
      {
        $group: {
          _id: "$doctorId",
          patientCount: {
            $sum: 1,
          },
        },
      },

      {
        $lookup: {
          from: "doctors",
          localField: "_id",
          foreignField: "_id",
          as: "doctor",
        },
      },

      {
        $unwind: {
          path: "$doctor",
          preserveNullAndEmptyArrays: true,
        },
      },

      {
        $project: {
          _id: 0,
          doctorId: "$_id",
          doctorName: "$doctor.name",
          specialization: "$doctor.specialization",
          patientCount: 1,
        },
      },

      {
        $sort: {
          patientCount: -1,
        },
      },
    ]);

    // ==========================================
    // 4. Patient Registration By Date
    // ==========================================

    const patientRegistrationPromise = Patient.aggregate([
      {
        $group: {
          _id: {
            $dateToString: {
              format: "%Y-%m-%d",
              date: "$date",
            },
          },

          patientCount: {
            $sum: 1,
          },
        },
      },

      {
        $sort: {
          _id: 1,
        },
      },

      {
        $project: {
          _id: 0,
          date: "$_id",
          patientCount: 1,
        },
      },
    ]);

    // ==========================================
    // Execute in parallel
    // ==========================================

    const [
      totalDoctors,
      totalPatients,
      patientsPerDoctor,
      patientRegistration,
    ] = await Promise.all([
      totalDoctorsPromise,
      totalPatientsPromise,
      patientsPerDoctorPromise,
      patientRegistrationPromise,
    ]);

    // ==========================================
    // Response
    // ==========================================

    res.status(200).json({
      success: true,
      data: {
        overview: {
          totalDoctors,
          totalPatients,
        },

        patientsPerDoctor,

        patientRegistration,
      },
    });
  },
);
