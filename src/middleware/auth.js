// checkt of de gebruiker is ingelogd via een jwt token

import jwt from "jsonwebtoken";

const authMiddleware = (req, res, next) => {
  const authHeader = req.headers["authorization"];

  if (!authHeader) {
    return res.status(401).json({ message: "Je moet ingelogd zijn" });
  }

  // token kan met of zonder "Bearer " worden meegestuurd
  const token = authHeader.startsWith("Bearer ") ? authHeader.split(" ")[1] : authHeader;

  try {
    const decoded = jwt.verify(token, process.env.AUTH_SECRET_KEY);
    req.user = decoded;
    next();
  } catch (err) {
    return res.status(401).json({ message: "Token is niet geldig" });
  }
};

export default authMiddleware;
