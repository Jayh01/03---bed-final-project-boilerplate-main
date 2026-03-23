// hier praat ik met de database voor alles met bookings

import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const haalBookingsOp = async () => {
  return await prisma.booking.findMany();
};

const haalBookingOpViaId = async (id) => {
  const booking = await prisma.booking.findUnique({ where: { id } });

  if (!booking) {
    const error = new Error(`Booking met id ${id} niet gevonden`);
    error.statusCode = 404;
    throw error;
  }

  return booking;
};

const maakBooking = async (data) => {
  return await prisma.booking.create({ data });
};

const updateBooking = async (id, data) => {
  const booking = await prisma.booking.findUnique({ where: { id } });

  if (!booking) {
    const error = new Error(`Booking met id ${id} niet gevonden`);
    error.statusCode = 404;
    throw error;
  }

  return await prisma.booking.update({ where: { id }, data });
};

const verwijderBooking = async (id) => {
  const booking = await prisma.booking.findUnique({ where: { id } });

  if (!booking) {
    const error = new Error(`Booking met id ${id} niet gevonden`);
    error.statusCode = 404;
    throw error;
  }

  return await prisma.booking.delete({ where: { id } });
};

export default { haalBookingsOp, haalBookingOpViaId, maakBooking, updateBooking, verwijderBooking };
