import mongoose from "mongoose";

const UserSchema = new mongoose.Schema(
  {
    name: { type: String },
    email: { type: String, required: true, unique: true },
    createdAt: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

// Use existing or create new
const User = mongoose.models.User || mongoose.model("User", UserSchema);

export default User;
