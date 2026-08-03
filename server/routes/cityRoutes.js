const express = require("express");

const City = require("../models/City");

const router = express.Router();

// GET all cities
router.get("/", async (req, res) => {
  try {
    const cities = await City.find().sort({ name: 1 });

    res.status(200).json(cities);
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch cities",
      error: error.message,
    });
  }
});

// GET cities by state slug
router.get("/state/:stateSlug", async (req, res) => {
  try {
    const cities = await City.find({
      stateSlug: req.params.stateSlug,
    }).sort({ name: 1 });

    res.status(200).json(cities);
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch cities",
      error: error.message,
    });
  }
});

// GET single city by slug
router.get("/:slug", async (req, res) => {
  try {
    const city = await City.findOne({
      slug: req.params.slug,
    });

    if (!city) {
      return res.status(404).json({
        message: "City not found",
      });
    }

    res.status(200).json(city);
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch city",
      error: error.message,
    });
  }
});

module.exports = router;