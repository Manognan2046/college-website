import mongoose from "mongoose";

const ProjectSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    principalInvestigator: { type: String },
    principalInvestigatorRef: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Faculty",
    },
    investigators: [{ type: String }],
    fundingAgency: { type: String },
    amount: { type: Number },
    amountCurrency: { type: String, default: "INR" },
    grantNumber: { type: String },
    startYear: { type: Number },
    endYear: { type: Number },
    duration: { type: String },
    description: { type: String },
    department: { type: mongoose.Schema.Types.ObjectId, ref: "Department" },
    status: {
      type: String,
      enum: ["ongoing", "completed", "planned"],
      default: "completed",
    },
    role: { type: String },
  },
  { timestamps: true }
);

const Project =
  mongoose.models.Project || mongoose.model("Project", ProjectSchema);
export default Project;
