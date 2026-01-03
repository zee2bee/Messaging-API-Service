const express = require("express");
const router = express.Router();
const ChangeRequest = require("../Models/ChangeRequest");

// CREATE
router.post("/", async (req, res) => {
  try {
    const request = await ChangeRequest.create(req.body);
    res.status(201).json(request);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// READ
router.get("/", async (req, res) => {
  try {
    const requests = await ChangeRequest.find().sort({ createdAt: -1 });
    res.json(requests);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// UPDATE STATUS
router.patch("/:id", async (req, res) => {
  try {
    const { status } = req.body;

    const updated = await ChangeRequest.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );

    if (!updated) {
      return res.status(404).json({ error: "Request not found" });
    }

    res.json(updated);
  } catch (error) {
    res.status(400).json({ error: "Invalid ID" });
  }
});

module.exports = router;
