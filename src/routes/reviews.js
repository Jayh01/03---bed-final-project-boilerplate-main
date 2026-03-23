// reviews routes

import express from "express";
import reviewsController from "../controllers/reviews.js";
import authMiddleware from "../middleware/auth.js";

const router = express.Router();

router.get("/", reviewsController.haalReviewsOp);
router.get("/:id", reviewsController.haalReviewOpViaId);

// post, put en delete hebben inloggen nodig
router.post("/", authMiddleware, reviewsController.maakReview);
router.put("/:id", authMiddleware, reviewsController.updateReview);
router.delete("/:id", authMiddleware, reviewsController.verwijderReview);

export default router;
