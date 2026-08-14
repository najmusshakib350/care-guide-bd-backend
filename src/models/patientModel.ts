import mongoose, { Document, Model, Types } from "mongoose";

export interface IPatient extends Document {
  name: string;
  age: number;
  condition: string;
  doctorId: Types.ObjectId;
  date: Date;
  createdAt: Date;
}

const patientSchema = new mongoose.Schema<IPatient>(
  {
    name: {
      type: String,
      required: [true, "Patient name is required"],
      trim: true,
      index: true,
    },

    age: {
      type: Number,
      required: [true, "Patient age is required"],
      min: [0, "Age cannot be negative"],
    },

    condition: {
      type: String,
      required: [true, "Patient condition is required"],
      trim: true,
    },

    doctorId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Doctor",
      required: [true, "Doctor ID is required"],
      index: true,
    },

    date: {
      type: Date,
      required: [true, "Date is required"],
      index: true,
    },
  },
  {
    timestamps: true,
  },
);

const Patient: Model<IPatient> =
  mongoose.models.Patient || mongoose.model<IPatient>("Patient", patientSchema);

export default Patient;
