import { Router } from "express";

import {
  deletePatient,
  getAllPatients,
  updatePatient,
} from "../controllers/patientController.js";

import { protect } from "../middleware/authMiddleware.js";

import { validate } from "../middleware/validateMiddleware.js";

import {
  getAllPatientsQuerySchema,
  patientIdParamSchema,
  updatePatientSchema,
} from "../validations/patientValidation.js";

const router = Router();

// ==========================================
// Get All Patients
// ==========================================

router.get(
  "/",
  protect,
  validate(getAllPatientsQuerySchema, "query"),
  getAllPatients,
);

// ==========================================
// Update Patient
// ==========================================

router.patch(
  "/:patientId",
  protect,
  validate(patientIdParamSchema, "params"),
  validate(updatePatientSchema, "body"),
  updatePatient,
);

// ==========================================
// Delete Patient
// ==========================================

router.delete(
  "/:patientId",
  protect,
  validate(patientIdParamSchema, "params"),
  deletePatient,
);

export default router;
