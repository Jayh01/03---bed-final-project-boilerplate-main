// hosts routes

import express from "express";
import hostsController from "../controllers/hosts.js";
import authMiddleware from "../middleware/auth.js";

const router = express.Router();

router.get("/", hostsController.haalHostsOp);
router.get("/:id", hostsController.haalHostOpViaId);

// post, put en delete hebben inloggen nodig
router.post("/", authMiddleware, hostsController.maakHost);
router.put("/:id", authMiddleware, hostsController.updateHost);
router.delete("/:id", authMiddleware, hostsController.verwijderHost);

export default router;
