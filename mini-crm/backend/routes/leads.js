const express = require("express");
const router = express.Router();
const Lead = require("../models/Lead");
const auth = require("../middleware/auth");

// GET all leads
router.get("/", async (req, res) => {
  const leads = await Lead.find().sort({ createdAt: -1 });
  res.json(leads);
});

// CREATE lead
router.post("/", async (req, res) => {
  const newLead = new Lead(req.body);
  const savedLead = await newLead.save();
  res.status(201).json(savedLead);
});

// UPDATE lead
router.put("/:id", auth, async (req, res) => {
  const updatedLead = await Lead.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );
  res.json(updatedLead);
});

// DELETE lead
router.delete("/:id", auth, async (req, res) => {
  await Lead.findByIdAndDelete(req.params.id);
  res.json({ message: "Lead deleted" });
});

module.exports = router;

// ADD note to a lead
router.post("/:id/notes", auth, async (req, res) => {
  try {
    const lead = await Lead.findById(req.params.id);
    if (!lead) return res.status(404).json({ message: "Lead not found" });

    lead.notes.push({ text: req.body.text });
    await lead.save();

    res.json(lead);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});