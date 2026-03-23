// controller voor login

import authService from "../services/auth.js";

const login = async (req, res, next) => {
  try {
    const { username, password } = req.body;
    const token = await authService.loginGebruiker(username, password);
    res.status(200).json({ message: "Ingelogd!", token });
  } catch (err) {
    next(err);
  }
};

export default { login };
