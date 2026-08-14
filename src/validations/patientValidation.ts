import { z } from "zod";

const objectIdRegex = /^[0-9a-fA-F]{24}$/;

// ==========================================
// Patient ID Params
// ==========================================

export const patientIdParamSchema = z.object({
  patientId: z.string().regex(objectIdRegex, "Invalid patient ID"),
});

// ==========================================
// Update Patient
// ==========================================

export const updatePatientSchema = z
  .object({
    name: z
      .string()
      .trim()
      .min(2, "Patient name must be at least 2 characters")
      .optional(),

    age: z
      .number()
      .int("Age must be an integer")
      .min(0, "Age cannot be negative")
      .optional(),

    condition: z
      .string()
      .trim()
      .min(2, "Condition must be at least 2 characters")
      .optional(),

    date: z.coerce
      .date({
        message: "Please provide a valid date",
      })
      .optional(),
  })
  .refine((data) => Object.keys(data).length > 0, {
    message: "At least one field is required to update the patient",
  });

// ==========================================
// Get All Patients Query
// ==========================================

export const getAllPatientsQuerySchema = z.object({
  search: z.string().trim().optional(),

  condition: z.string().trim().optional(),

  date: z.coerce.date().optional(),

  page: z.coerce.number().int().min(1).default(1),

  limit: z.coerce.number().int().min(1).max(100).default(10),
});

// ==========================================
// Types
// ==========================================

export type UpdatePatientInput = z.infer<typeof updatePatientSchema>;

export type GetAllPatientsQuery = z.infer<typeof getAllPatientsQuerySchema>;
