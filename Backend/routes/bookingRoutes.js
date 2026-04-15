import express from "express";
import {
  getBookings,
  updateBookingStatus,
  createBooking,
} from "../controllers/bookingController.js";

const router = express.Router();

router.get("/", getBookings);
router.post("/", createBooking);
router.put("/:id/status", updateBookingStatus);

export default router;