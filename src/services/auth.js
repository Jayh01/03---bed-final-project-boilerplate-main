// hier zit de login logica

import jwt from "jsonwebtoken";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const loginGebruiker = async (username, password) => {
  const user = await prisma.user.findUnique({ where: { username } });

  if (!user || user.password !== password) {
    const error = new Error("Gebruikersnaam of wachtwoord klopt niet");
    error.statusCode = 401;
    throw error;
  }

  // maak een jwt token aan met de user id erin
  const token = jwt.sign({ userId: user.id }, process.env.AUTH_SECRET_KEY, {
    expiresIn: "1h",
  });

  return token;
};

export default { loginGebruiker };
