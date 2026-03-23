// controller voor hosts

import hostsService from "../services/hosts.js";

const haalHostsOp = async (req, res, next) => {
  try {
    const hosts = await hostsService.haalHostsOp();
    res.status(200).json(hosts);
  } catch (err) {
    next(err);
  }
};

const haalHostOpViaId = async (req, res, next) => {
  try {
    const host = await hostsService.haalHostOpViaId(req.params.id);
    res.status(200).json(host);
  } catch (err) {
    next(err);
  }
};

const maakHost = async (req, res, next) => {
  try {
    const host = await hostsService.maakHost(req.body);
    res.status(201).json(host);
  } catch (err) {
    next(err);
  }
};

const updateHost = async (req, res, next) => {
  try {
    const host = await hostsService.updateHost(req.params.id, req.body);
    res.status(200).json(host);
  } catch (err) {
    next(err);
  }
};

const verwijderHost = async (req, res, next) => {
  try {
    await hostsService.verwijderHost(req.params.id);
    res.status(200).json({ message: "Host verwijderd" });
  } catch (err) {
    next(err);
  }
};

export default { haalHostsOp, haalHostOpViaId, maakHost, updateHost, verwijderHost };
