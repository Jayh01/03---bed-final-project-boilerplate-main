// controller voor properties

import propertiesService from "../services/properties.js";

const haalPropertiesOp = async (req, res, next) => {
  try {
    const properties = await propertiesService.haalPropertiesOp();
    res.status(200).json(properties);
  } catch (err) {
    next(err);
  }
};

const haalPropertyOpViaId = async (req, res, next) => {
  try {
    const property = await propertiesService.haalPropertyOpViaId(req.params.id);
    res.status(200).json(property);
  } catch (err) {
    next(err);
  }
};

const maakProperty = async (req, res, next) => {
  try {
    const property = await propertiesService.maakProperty(req.body);
    res.status(201).json(property);
  } catch (err) {
    next(err);
  }
};

const updateProperty = async (req, res, next) => {
  try {
    const property = await propertiesService.updateProperty(req.params.id, req.body);
    res.status(200).json(property);
  } catch (err) {
    next(err);
  }
};

const verwijderProperty = async (req, res, next) => {
  try {
    await propertiesService.verwijderProperty(req.params.id);
    res.status(200).json({ message: "Property verwijderd" });
  } catch (err) {
    next(err);
  }
};

export default { haalPropertiesOp, haalPropertyOpViaId, maakProperty, updateProperty, verwijderProperty };
