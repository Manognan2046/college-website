import mongoose from "mongoose";

const PublicationSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    year: { type: Number },
    venue: { type: String },
    index: { type: String },
    authors: [{ type: String }],
    facultyRefs: [{ type: mongoose.Schema.Types.ObjectId, ref: "Faculty" }],
    department: { type: mongoose.Schema.Types.ObjectId, ref: "Department" },
    notes: { type: String },
  },
  { timestamps: true }
);

const Publication =
  mongoose.models.Publication ||
  mongoose.model("Publication", PublicationSchema);
export default Publication;
