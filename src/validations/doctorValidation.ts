import { z } from "zod";

const objectIdRegex = /^[0-9a-fA-F]{24}$/;

// ==========================================
// Create Doctor
// ==========================================

export const createDoctorSchema = z.object({
  name: z.string().trim().min(2, "Doctor name must be at least 2 characters"),

  specialization: z
    .string()
    .trim()
    .min(2, "Specialization must be at least 2 characters"),

  hospital: z
    .string()
    .trim()
    .min(2, "Hospital name must be at least 2 characters"),

  phone: z.string().trim().min(7, "Phone number must be at least 7 characters"),

  email: z.string().trim().email("Please provide a valid email"),
});

// ==========================================
// Add Patient
// ==========================================

export const addPatientSchema = z.object({
  name: z.string().trim().min(2, "Patient name must be at least 2 characters"),

  age: z
    .number()
    .int("Age must be an integer")
    .min(0, "Age cannot be negative"),

  condition: z
    .string()
    .trim()
    .min(2, "Condition must be at least 2 characters"),

  date: z.coerce.date({
    message: "Please provide a valid date",
  }),
});

// ==========================================
// Doctor ID params
// ==========================================

export const doctorIdParamSchema = z.object({
  doctorId: z.string().regex(objectIdRegex, "Invalid doctor ID"),
});

// ==========================================
// Patient ID params
// ==========================================

export const doctorPatientParamsSchema = z.object({
  doctorId: z.string().regex(objectIdRegex, "Invalid doctor ID"),

  patientId: z.string().regex(objectIdRegex, "Invalid patient ID"),
});

// ==========================================
// Get Doctors Query
// ==========================================

export const getDoctorsQuerySchema = z.object({
  search: z.string().trim().optional(),

  hospital: z.string().trim().optional(),

  date: z.coerce.date().optional(),

  page: z.coerce.number().int().min(1).default(1),

  limit: z.coerce.number().int().min(1).max(100).default(10),
});
