// controller voor users - hier verwerk ik de requests

import usersService from "../services/users.js";

const haalGebruikersOp = async (req, res, next) => {
  try {
    const users = await usersService.haalGebruikersOp();
    res.status(200).json(users);
  } catch (err) {
    next(err);
  }
};

const haalGebruikerOpViaId = async (req, res, next) => {
  try {
    const user = await usersService.haalGebruikerOpViaId(req.params.id);
    res.status(200).json(user);
  } catch (err) {
    next(err);
  }
};

const maakGebruiker = async (req, res, next) => {
  try {
    const user = await usersService.maakGebruiker(req.body);
    res.status(201).json(user);
  } catch (err) {
    next(err);
  }
};

const updateGebruiker = async (req, res, next) => {
  try {
    const user = await usersService.updateGebruiker(req.params.id, req.body);
    res.status(200).json(user);
  } catch (err) {
    next(err);
  }
};

const verwijderGebruiker = async (req, res, next) => {
  try {
    await usersService.verwijderGebruiker(req.params.id);
    res.status(200).json({ message: "Gebruiker verwijderd" });
  } catch (err) {
    next(err);
  }
};

export default {
  haalGebruikersOp,
  haalGebruikerOpViaId,
  maakGebruiker,
  updateGebruiker,
  verwijderGebruiker,
};
