const express = require("express");

const State = require("../models/State");

const router = express.Router();

// GET all states
router.get("/", async (req, res) => {
  try {
    const states = await State.find().sort({ name: 1 });

    res.status(200).json(states);
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch states",
      error: error.message,
    });
  }
});

// GET single state by slug
router.get("/:slug", async (req, res) => {
  try {
    const state = await State.findOne({
      slug: req.params.slug,
    });

    if (!state) {
      return res.status(404).json({
        message: "State not found",
      });
    }

    res.status(200).json(state);
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch state",
      error: error.message,
    });
  }
});

module.exports = router;