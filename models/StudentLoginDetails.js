import mongoose from "mongoose";

const StudentLoginDetailsSchema = new mongoose.Schema(
  {
    email: { type: String, required: true },
    password: { type: String, required: true },
    student: [{ type: mongoose.Schema.Types.ObjectId, ref: "Student" }],
  }
);

const StudentLoginDetails =
  mongoose.models.StudentLoginDetails ||
  mongoose.model("StudentLoginDetails", StudentLoginDetailsSchema);

export default StudentLoginDetails;