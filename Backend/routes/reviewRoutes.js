import express from "express";
import { addReview, getReviewsForDestination, getAllReviews } from "../controllers/reviewController.js";
import Review from "../models/Review.js";

const router = express.Router();

router.post("/", addReview);
router.get("/:destinationId", getReviewsForDestination);
// new route to fetch all reviews for admin dashboard
router.get("/all", async (req, res) => {
  try {
    const reviews = await Review.find().populate("userId", "name").populate("destinationId", "name");
    res.json(reviews);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;