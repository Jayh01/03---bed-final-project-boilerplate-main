// controller voor bookings

import bookingsService from "../services/bookings.js";

const haalBookingsOp = async (req, res, next) => {
  try {
    const bookings = await bookingsService.haalBookingsOp();
    res.status(200).json(bookings);
  } catch (err) {
    next(err);
  }
};

const haalBookingOpViaId = async (req, res, next) => {
  try {
    const booking = await bookingsService.haalBookingOpViaId(req.params.id);
    res.status(200).json(booking);
  } catch (err) {
    next(err);
  }
};

const maakBooking = async (req, res, next) => {
  try {
    const booking = await bookingsService.maakBooking(req.body);
    res.status(201).json(booking);
  } catch (err) {
    next(err);
  }
};

const updateBooking = async (req, res, next) => {
  try {
    const booking = await bookingsService.updateBooking(req.params.id, req.body);
    res.status(200).json(booking);
  } catch (err) {
    next(err);
  }
};

const verwijderBooking = async (req, res, next) => {
  try {
    await bookingsService.verwijderBooking(req.params.id);
    res.status(200).json({ message: "Booking verwijderd" });
  } catch (err) {
    next(err);
  }
};

export default { haalBookingsOp, haalBookingOpViaId, maakBooking, updateBooking, verwijderBooking };
