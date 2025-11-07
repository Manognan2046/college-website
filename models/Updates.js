import mongoose from "mongoose";

const UpdatesSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    description: { type: String },
  },
  { timestamps: true }
);

const Updates = mongoose.models.Updates || mongoose.model("Updates", UpdatesSchema);

export default Updates;