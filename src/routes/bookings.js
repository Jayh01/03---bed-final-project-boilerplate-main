// bookings routes

import express from "express";
import bookingsController from "../controllers/bookings.js";
import authMiddleware from "../middleware/auth.js";

const router = express.Router();

router.get("/", bookingsController.haalBookingsOp);
router.get("/:id", bookingsController.haalBookingOpViaId);

// post, put en delete hebben inloggen nodig
router.post("/", authMiddleware, bookingsController.maakBooking);
router.put("/:id", authMiddleware, bookingsController.updateBooking);
router.delete("/:id", authMiddleware, bookingsController.verwijderBooking);

export default router;
