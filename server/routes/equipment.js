const express = require("express");
const Equipment = require("../models/Equipment");
const Booking = require("../models/Booking");
const User = require("../models/User");
const auth = require("../middleware/auth");

const router = express.Router();

async function adminOnly(req, res, next) {
  try {
    const isAdmin = await User.exists({ _id: req.userId, role: "admin" });
    if (!isAdmin) return res.status(403).json({ message: "Admins only" });
    next();
  } catch (err) {
    res.status(500).json({ message: "Something went wrong" });
  }
}

router.get("/", async (req, res) => {
  try {
    res.json(await Equipment.find().sort("name"));
  } catch (err) {
    res.status(500).json({ message: "Something went wrong" });
  }
});

router.post("/", auth, adminOnly, async (req, res) => {
  try {
    const { name, description } = req.body || {};
    if (!name || !String(name).trim()) {
      return res.status(400).json({ message: "Name is required" });
    }
    res.status(201).json(await Equipment.create({ name, description }));
  } catch (err) {
    if (err.code === 11000) {
      return res.status(409).json({ message: "Equipment already exists" });
    }
    res.status(500).json({ message: "Something went wrong" });
  }
});

router.delete("/:id", auth, adminOnly, async (req, res) => {
  try {
    const item = await Equipment.findByIdAndDelete(req.params.id);
    if (!item) return res.status(404).json({ message: "Equipment not found" });
    await Booking.deleteMany({ equipment: item._id });
    res.json({ message: "Equipment removed" });
  } catch (err) {
    res.status(500).json({ message: "Something went wrong" });
  }
});

router.get("/me/admin", auth, adminOnly, (req, res) => res.json({ admin: true }));

module.exports = router;