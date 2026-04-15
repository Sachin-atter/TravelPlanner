import Review from "../models/Review.js";

export const addReview = async (req, res) => {
  try {
    const review = await Review.create(req.body);
    res.status(201).json(review);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const getReviewsForDestination = async (req, res) => {
  try {
    const reviews = await Review.find({ destinationId: req.params.destinationId }).populate("userId", "name");
    res.json(reviews);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// new: return all reviews
export const getAllReviews = async (req, res) => {
  try {
    const reviews = await Review.find().populate("userId", "name").populate("destinationId", "name");
    res.json(reviews);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};