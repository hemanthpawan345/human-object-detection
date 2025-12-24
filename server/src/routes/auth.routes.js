import express from "express";
import {
  requestOtp,
  verifyOtpAndRegister,
  loginUser,
} from "../controllers/auth.controller.js";

const router = express.Router();

router.post("/request-otp", requestOtp);
router.post("/verify-otp", verifyOtpAndRegister);
router.post("/login", loginUser);

export default router;
