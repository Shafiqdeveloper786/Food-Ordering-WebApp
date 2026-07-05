import mongoose, { Schema, model, models } from "mongoose";

const UserSchema = new Schema(
  {
    name: { type: String },
    email: { type: String, unique: true, required: true },
    emailVerified: { type: Date, default: null },
    image: { type: String },
    provider: { type: String, enum: ["google", "facebook", "credentials"] },
    passwordHash: { type: String },
    role: { type: String, default: "user", enum: ["user", "admin"] },
  },
  {
    timestamps: true,
  }
);

export const User = models.User || model("User", UserSchema);
export default User;
