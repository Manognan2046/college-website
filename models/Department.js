import mongoose from "mongoose";

const DepartmentSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    code: { type: String },
    description: { type: String },
    courses: [{ type: mongoose.Schema.Types.ObjectId, ref: "Course" }],
    students: [{ type: mongoose.Schema.Types.ObjectId, ref: "Student" }],
    faculty: [{ type: mongoose.Schema.Types.ObjectId, ref: "Faculty" }],
  },
  { timestamps: true }
);

const Department =
  mongoose.models.Department || mongoose.model("Department", DepartmentSchema);

export default Department;
