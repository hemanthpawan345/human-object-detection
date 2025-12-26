import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../models/User.model.js";
import Otp from "../models/Otp.model.js";
import { generateProfile } from "../utils/profileGenerator.js";
import { sendOtpEmail } from "../utils/sendOtp.js";

export const requestOtp = async (req, res) => {
  const { email } = req.body;

  const existingUser = await User.findOne({ email });
  if (existingUser) {
    return res.status(409).json({
      message: "Email already registered",
    });
  }
  const otp = Math.floor(100000 + Math.random() * 900000).toString();
  const otpHash = await bcrypt.hash(otp, 10);

  await Otp.deleteMany({ email });

  await Otp.create({
    email,
    otpHash,
    expiresAt: new Date(Date.now() + 5 * 60 * 1000),
  });

  await sendOtpEmail(email, otp);

  res.json({ message: "Otp sent to email" });
};

export const verifyOtpAndRegister = async (req, res) => {
  const { email, otp, password } = req.body;
  
  const existingUser = await User.findOne({ email });
  if (existingUser) {
    return res.status(409).json({
      message: "Email already registered",
    });
  }
  const record = await Otp.findOne({ email });
  if (!record) {
    return res.status(400).json({ message: "OTP expired or not found" });
  }

  if (record.expiresAt < new Date()) {
    await Otp.deleteMany({ email });
    return res.status(400).json({ message: "OTP expired" });
  }

  const isValid = await bcrypt.compare(otp, record.otpHash);
  if (!isValid) {
    return res.status(400).json({ message: "Invalid OTP" });
  }

  const passwordHash = await bcrypt.hash(password, 10);

  const user = await User.create({
    email,
    passwordHash,
    authProvider: "email",
    isEmailVerified: true,
    profile: generateProfile(),
  });

  await Otp.deleteMany({ email });

  const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
    expiresIn: "7d",
  });

  res.json({
    token,
    user,
  });
};

export const loginUser = async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email });
  if (!user) {
    return res.status(400).json({ message: "User not found" });
  }

  if (!user.passwordHash) {
    return res.status(400).json({ message: "Login not allowed" });
  }

  const isMatch = await bcrypt.compare(password, user.passwordHash);
  if (!isMatch) {
    return res.status(400).json({ message: "Invalid credentials" });
  }

  const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
    expiresIn: "7d",
  });

  res.json({ token, user });
};
