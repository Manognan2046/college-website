import mongoose from "mongoose";

const FacultySchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    empId: { type: String },
    designation: { type: String },
    role: { type: String },
    qualifications: { type: String },
    email: { type: String },
    areasOfInterest: [{ type: String }],
    isContract: { type: Boolean, default: false },
    department: { type: mongoose.Schema.Types.ObjectId, ref: "Department" },
  },
  { timestamps: true }
);

const Faculty =
  mongoose.models.Faculty || mongoose.model("Faculty", FacultySchema);

export default Faculty;
