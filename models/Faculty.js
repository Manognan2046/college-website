import mongoose from "mongoose";

const FacultySchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    designation: { type: String },
    email: { type: String },
    department: { type: mongoose.Schema.Types.ObjectId, ref: "Department" },
  },
  { timestamps: true }
);

const Faculty =
  mongoose.models.Faculty || mongoose.model("Faculty", FacultySchema);

export default Faculty;
