// hier praat ik met de database voor alles met hosts

import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const haalHostsOp = async () => {
  return await prisma.host.findMany();
};

const haalHostOpViaId = async (id) => {
  const host = await prisma.host.findUnique({ where: { id } });

  if (!host) {
    const error = new Error(`Host met id ${id} niet gevonden`);
    error.statusCode = 404;
    throw error;
  }

  return host;
};

const maakHost = async (data) => {
  return await prisma.host.create({ data });
};

const updateHost = async (id, data) => {
  const host = await prisma.host.findUnique({ where: { id } });

  if (!host) {
    const error = new Error(`Host met id ${id} niet gevonden`);
    error.statusCode = 404;
    throw error;
  }

  return await prisma.host.update({ where: { id }, data });
};

const verwijderHost = async (id) => {
  const host = await prisma.host.findUnique({ where: { id } });

  if (!host) {
    const error = new Error(`Host met id ${id} niet gevonden`);
    error.statusCode = 404;
    throw error;
  }

  return await prisma.host.delete({ where: { id } });
};

export default { haalHostsOp, haalHostOpViaId, maakHost, updateHost, verwijderHost };
