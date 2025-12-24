import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    email: {
      type: String,
      required: true,
      unique: true,
    },
    passwordHash: {
      type: String,
      required: true,
    },
    authProvider: {
      type: String,
      enum: ["email"],
      required: true,
    },
    isEmailVerified: {
      type: Boolean,
      default: false,
    },
    profile: {
      displayName: String,
      avatarUrl: String,
      accentColor: String,
      bio: String,
    },
  },
  { timestamps: true }
);

export default mongoose.model("User", userSchema);
