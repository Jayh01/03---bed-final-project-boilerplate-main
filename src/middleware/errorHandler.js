// vangt alle fouten op in de app

const errorHandler = (err, req, res, next) => {
  console.error(err.stack);

  // als verplichte velden missen
  if (err.name === "PrismaClientValidationError") {
    return res.status(400).json({ message: "Ongeldige data meegestuurd" });
  }

  // als iets al bestaat of niet klopt in de database
  if (err.name === "PrismaClientKnownRequestError") {
    return res.status(400).json({ message: "Verzoek kon niet worden verwerkt" });
  }

  const statusCode = err.statusCode || 500;
  const message = err.message || "Er is iets fout gegaan";

  res.status(statusCode).json({ message });
};

export default errorHandler;
