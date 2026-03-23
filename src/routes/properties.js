// properties routes

import express from "express";
import propertiesController from "../controllers/properties.js";
import authMiddleware from "../middleware/auth.js";

const router = express.Router();

router.get("/", propertiesController.haalPropertiesOp);
router.get("/:id", propertiesController.haalPropertyOpViaId);

// post, put en delete hebben inloggen nodig
router.post("/", authMiddleware, propertiesController.maakProperty);
router.put("/:id", authMiddleware, propertiesController.updateProperty);
router.delete("/:id", authMiddleware, propertiesController.verwijderProperty);

export default router;
