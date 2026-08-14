import { Router } from "express";

import {
  addPatientToDoctor,
  createDoctor,
  deletePatientFromDoctor,
  getAllDoctors,
  getDoctorPatients,
} from "../controllers/doctorController.js";

import { protect } from "../middleware/authMiddleware.js";

import { validate } from "../middleware/validateMiddleware.js";

import {
  addPatientSchema,
  createDoctorSchema,
  doctorIdParamSchema,
  doctorPatientParamsSchema,
  getDoctorsQuerySchema,
} from "../validations/doctorValidation.js";

const router = Router();

// ==========================================
// Doctor Routes
// ==========================================

// Create Doctor
router.post("/", protect, validate(createDoctorSchema, "body"), createDoctor);

// Get All Doctors
router.get(
  "/",
  protect,
  validate(getDoctorsQuerySchema, "query"),
  getAllDoctors,
);

// ==========================================
// Patient Routes
// ==========================================

// Get patients under a doctor
router.get(
  "/:doctorId/patients",
  protect,
  validate(doctorIdParamSchema, "params"),
  getDoctorPatients,
);

// Add patient to doctor
router.post(
  "/:doctorId/patients",
  protect,
  validate(doctorIdParamSchema, "params"),
  validate(addPatientSchema, "body"),
  addPatientToDoctor,
);

// Delete patient from doctor
router.delete(
  "/:doctorId/patients/:patientId",
  protect,
  validate(doctorPatientParamsSchema, "params"),
  deletePatientFromDoctor,
);

export default router;
