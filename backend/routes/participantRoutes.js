const express = require("express");
const router = express.Router();
const Participant = require("../models/Participant");

// CREATE
router.post("/", async (req, res) => {
  const newParticipant = new Participant(req.body);
  const saved = await newParticipant.save();
  res.json(saved);
});

// READ ALL
router.get("/", async (req, res) => {
  const participants = await Participant.find();
  res.json(participants);
});

// DELETE
router.delete("/:id", async (req, res) => {
  await Participant.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted successfully" });
});

// UPDATE
router.put("/:id", async (req, res) => {
  const updated = await Participant.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );
  res.json(updated);
});

module.exports = router;