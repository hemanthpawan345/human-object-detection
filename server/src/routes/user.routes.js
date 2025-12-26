import express from "express";
import User from "../models/User.model.js";
import { protect } from "../middleware/auth.middleware.js";

const router = express.Router();

router.get("/me", protect, async (req, res) => {
  const user = await User.findById(req.userId).select("-passwordHash");
  res.json(user);
});

router.put("/me", protect, async (req, res) => {
  const { displayName, avatarUrl } = req.body;

  const user = await User.findByIdAndUpdate(
    req.userId,
    {
      "profile.displayName": displayName,
      "profile.avatarUrl": avatarUrl,
    },
    { new: true }
  ).select("-passwordHash");

  res.json(user);
});

export default router;
