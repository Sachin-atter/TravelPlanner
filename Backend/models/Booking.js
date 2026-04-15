import mongoose from "mongoose";

const bookingSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  destinationId: { type: mongoose.Schema.Types.ObjectId, ref: "Destination", required: true },
  bookingDate: { type: Date, default: Date.now },
  travelDate: { type: Date, required: true },
  numberOfPeople: { type: Number, required: true },
  totalPrice: { type: Number, required: true },
  status: { type: String, default: "Pending" },
});

export default mongoose.model("Booking", bookingSchema);