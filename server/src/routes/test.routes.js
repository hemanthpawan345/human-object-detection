import express from "express";
import { createTest, getTests } from "../controllers/test.controller.js";

const router = express.Router();

router.post("/", createTest);
router.get("/", getTests);

export default router;
