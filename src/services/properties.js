// hier praat ik met de database voor alles met properties

import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const haalPropertiesOp = async () => {
  return await prisma.property.findMany();
};

const haalPropertyOpViaId = async (id) => {
  const property = await prisma.property.findUnique({ where: { id } });

  if (!property) {
    const error = new Error(`Property met id ${id} niet gevonden`);
    error.statusCode = 404;
    throw error;
  }

  return property;
};

const maakProperty = async (data) => {
  return await prisma.property.create({ data });
};

const updateProperty = async (id, data) => {
  const property = await prisma.property.findUnique({ where: { id } });

  if (!property) {
    const error = new Error(`Property met id ${id} niet gevonden`);
    error.statusCode = 404;
    throw error;
  }

  return await prisma.property.update({ where: { id }, data });
};

const verwijderProperty = async (id) => {
  const property = await prisma.property.findUnique({ where: { id } });

  if (!property) {
    const error = new Error(`Property met id ${id} niet gevonden`);
    error.statusCode = 404;
    throw error;
  }

  return await prisma.property.delete({ where: { id } });
};

export default { haalPropertiesOp, haalPropertyOpViaId, maakProperty, updateProperty, verwijderProperty };
