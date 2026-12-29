const express = require("express");
const router = express.Router();
const mongoose = require("mongoose");
const Student = require("../models/Student");

router.get("/", async (req, res, next) => {
  try {
    const students = await Student.find().sort({ createdAt: -1 });
    res.json(students);
  } catch (err) { next(err); }
});

router.post("/", async (req, res, next) => {
  try {
    const created = await Student.create(req.body);
    res.status(201).json(created);
  } catch (err) {
    if (err.code === 11000) return res.status(409).json({ error: "Roll number already exists" });
    res.status(400).json({ error: err.message });
  }
});

router.delete("/:id", async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ error: "Invalid student ID" });
    }
    const deleted = await Student.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ error: "Student not found" });
    res.json({ deleted: true, id: deleted._id });
  } catch (err) { next(err); }
});

module.exports = router;
