import Destination from "../models/Destination.js";

/* ---------- Create a new destination ---------- */
export const createDestination = async (req, res) => {
  try {
    const destination = new Destination(req.body);
    await destination.save();
    res.status(201).json(destination);
  } catch (err) {
    res.status(500).json({ message: "Error creating destination", error: err.message });
  }
};

/* ---------- Get all destinations ---------- */
export const getDestinations = async (req, res) => {
  try {
    const destinations = await Destination.find();
    res.status(200).json(destinations);
  } catch (err) {
    res.status(500).json({ message: "Error fetching destinations", error: err.message });
  }
};

/* ---------- Update destination ---------- */
export const updateDestination = async (req, res) => {
  try {
    const { id } = req.params;
    const updated = await Destination.findByIdAndUpdate(id, req.body, { new: true });
    res.status(200).json(updated);
  } catch (err) {
    res.status(500).json({ message: "Error updating destination", error: err.message });
  }
};

/* ---------- Delete destination ---------- */
export const deleteDestination = async (req, res) => {
  try {
    const { id } = req.params;
    await Destination.findByIdAndDelete(id);
    res.status(200).json({ message: "Destination deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: "Error deleting destination", error: err.message });
  }
};