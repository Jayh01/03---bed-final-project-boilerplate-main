// controller voor reviews

import reviewsService from "../services/reviews.js";

const haalReviewsOp = async (req, res, next) => {
  try {
    const reviews = await reviewsService.haalReviewsOp();
    res.status(200).json(reviews);
  } catch (err) {
    next(err);
  }
};

const haalReviewOpViaId = async (req, res, next) => {
  try {
    const review = await reviewsService.haalReviewOpViaId(req.params.id);
    res.status(200).json(review);
  } catch (err) {
    next(err);
  }
};

const maakReview = async (req, res, next) => {
  try {
    const review = await reviewsService.maakReview(req.body);
    res.status(201).json(review);
  } catch (err) {
    next(err);
  }
};

const updateReview = async (req, res, next) => {
  try {
    const review = await reviewsService.updateReview(req.params.id, req.body);
    res.status(200).json(review);
  } catch (err) {
    next(err);
  }
};

const verwijderReview = async (req, res, next) => {
  try {
    await reviewsService.verwijderReview(req.params.id);
    res.status(200).json({ message: "Review verwijderd" });
  } catch (err) {
    next(err);
  }
};

export default { haalReviewsOp, haalReviewOpViaId, maakReview, updateReview, verwijderReview };
