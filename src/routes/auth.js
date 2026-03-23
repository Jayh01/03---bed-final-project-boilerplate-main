// auth routes - alleen de login route

import express from "express";
import authController from "../controllers/auth.js";

const router = express.Router();

router.post("/login", authController.login);

export default router;
