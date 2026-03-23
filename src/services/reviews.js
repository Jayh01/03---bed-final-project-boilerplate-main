// hier praat ik met de database voor alles met reviews

import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const haalReviewsOp = async () => {
  return await prisma.review.findMany();
};

const haalReviewOpViaId = async (id) => {
  const review = await prisma.review.findUnique({ where: { id } });

  if (!review) {
    const error = new Error(`Review met id ${id} niet gevonden`);
    error.statusCode = 404;
    throw error;
  }

  return review;
};

const maakReview = async (data) => {
  return await prisma.review.create({ data });
};

const updateReview = async (id, data) => {
  const review = await prisma.review.findUnique({ where: { id } });

  if (!review) {
    const error = new Error(`Review met id ${id} niet gevonden`);
    error.statusCode = 404;
    throw error;
  }

  return await prisma.review.update({ where: { id }, data });
};

const verwijderReview = async (id) => {
  const review = await prisma.review.findUnique({ where: { id } });

  if (!review) {
    const error = new Error(`Review met id ${id} niet gevonden`);
    error.statusCode = 404;
    throw error;
  }

  return await prisma.review.delete({ where: { id } });
};

export default { haalReviewsOp, haalReviewOpViaId, maakReview, updateReview, verwijderReview };
