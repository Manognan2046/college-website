import mongoose from "mongoose";

const ResearchSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    description: { type: String },
    resources: [{ type: String }],
    labs: [
      {
        name: String,
        description: String,
        hardware: [String],
        software: [String],
      },
    ],
    department: { type: mongoose.Schema.Types.ObjectId, ref: "Department" },
  },
  { timestamps: true }
);

const Research =
  mongoose.models.Research || mongoose.model("Research", ResearchSchema);
export default Research;
