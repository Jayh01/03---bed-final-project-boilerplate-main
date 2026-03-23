// hier praat ik met de database via prisma voor alles met users

import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const haalGebruikersOp = async () => {
  return await prisma.user.findMany();
};

const haalGebruikerOpViaId = async (id) => {
  const user = await prisma.user.findUnique({ where: { id } });

  // als de user niet bestaat, gooi ik een 404 fout
  if (!user) {
    const error = new Error(`Gebruiker met id ${id} niet gevonden`);
    error.statusCode = 404;
    throw error;
  }

  return user;
};

const maakGebruiker = async (data) => {
  return await prisma.user.create({ data });
};

const updateGebruiker = async (id, data) => {
  const user = await prisma.user.findUnique({ where: { id } });

  if (!user) {
    const error = new Error(`Gebruiker met id ${id} niet gevonden`);
    error.statusCode = 404;
    throw error;
  }

  return await prisma.user.update({ where: { id }, data });
};

const verwijderGebruiker = async (id) => {
  const user = await prisma.user.findUnique({ where: { id } });

  if (!user) {
    const error = new Error(`Gebruiker met id ${id} niet gevonden`);
    error.statusCode = 404;
    throw error;
  }

  return await prisma.user.delete({ where: { id } });
};

export default {
  haalGebruikersOp,
  haalGebruikerOpViaId,
  maakGebruiker,
  updateGebruiker,
  verwijderGebruiker,
};
