const express = require("express");
const mongoose = require("mongoose");
const Booking = require("../models/Booking");
const Equipment = require("../models/Equipment");
const auth = require("../middleware/auth");

const router = express.Router();
router.use(auth);

router.post("/", async (req, res) => {
  try {
    const { equipmentId, startTime, endTime } = req.body || {};
    const start = new Date(startTime);
    const end = new Date(endTime);

    if (!mongoose.isValidObjectId(equipmentId) || isNaN(start) || isNaN(end)) {
      return res.status(400).json({ message: "Equipment, start and end time are required" });
    }
    if (start < new Date() || end <= start) {
      return res.status(400).json({ message: "Choose a future time, with end after start" });
    }
    const MAX_HOURS = 3;
    if (end - start > MAX_HOURS * 60 * 60 * 1000) {
      return res.status(400).json({ message: `You can book for up to ${MAX_HOURS} hours` });
    }
    if (!(await Equipment.exists({ _id: equipmentId }))) {
      return res.status(404).json({ message: "Equipment not found" });
    }

    const clash = await Booking.findOne({
      equipment: equipmentId,
      startTime: { $lt: end },
      endTime: { $gt: start }
    });
    if (clash) return res.status(409).json({ message: "Slot already booked" });

    const booking = await Booking.create({
      user: req.userId, equipment: equipmentId, startTime: start, endTime: end
    });
    res.status(201).json(booking);
  } catch (err) {
    res.status(500).json({ message: "Something went wrong" });
  }
});
router.get("/slots/:equipmentId", async (req, res) => {
  try {
    const { equipmentId } = req.params;
    if (!mongoose.isValidObjectId(equipmentId)) {
      return res.status(400).json({ message: "Invalid equipment" });
    }

    const slots = await Booking.find(
      { equipment: equipmentId, endTime: { $gt: new Date() } },
      "startTime endTime -_id"
    ).sort("startTime");
    res.json(slots);
  } catch (err) {
    res.status(500).json({ message: "Something went wrong" });
  }
});
router.get("/mine", async (req, res) => {
  try {
    const bookings = await Booking.find({ user: req.userId })
      .populate("equipment", "name")
      .sort("startTime");
    res.json(bookings);
  } catch (err) {
    res.status(500).json({ message: "Something went wrong" });
  }
});

router.delete("/:id", async (req, res) => {
  try {
    const deleted = await Booking.findOneAndDelete({ _id: req.params.id, user: req.userId });
    if (!deleted) return res.status(404).json({ message: "Booking not found" });
    res.json({ message: "Booking cancelled" });
  } catch (err) {
    res.status(500).json({ message: "Something went wrong" });
  }
});

module.exports = router;