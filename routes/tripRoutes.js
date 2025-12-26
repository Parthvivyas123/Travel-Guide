import express from "express";
import Trip from "../models/Trip.js";
import { authMiddleware } from "../middleware/authMiddleware.js";

const router = express.Router();

// Get current user's trips
router.get("/", authMiddleware, async (req, res) => {
  const trips = await Trip.find({ user: req.user.userId }).sort({ createdAt: -1 });
  res.json(trips);
});

// Add new trip
router.post("/", authMiddleware, async (req, res) => {
  const { destination, startDate, endDate, notes } = req.body;

  const trip = await Trip.create({
    user: req.user.userId,
    destination,
    startDate,
    endDate,
    notes,
  });

  res.status(201).json(trip);
});

// Delete trip
router.delete("/:id", authMiddleware, async (req, res) => {
  await Trip.deleteOne({ _id: req.params.id, user: req.user.userId });
  res.json({ message: "Trip deleted" });
});

export default router;
