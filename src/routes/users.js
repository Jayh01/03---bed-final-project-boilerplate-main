// users routes

import express from "express";
import usersController from "../controllers/users.js";
import authMiddleware from "../middleware/auth.js";

const router = express.Router();

router.get("/", usersController.haalGebruikersOp);
router.get("/:id", usersController.haalGebruikerOpViaId);
router.post("/", usersController.maakGebruiker);

// put en delete hebben inloggen nodig
router.put("/:id", authMiddleware, usersController.updateGebruiker);
router.delete("/:id", authMiddleware, usersController.verwijderGebruiker);

export default router;
