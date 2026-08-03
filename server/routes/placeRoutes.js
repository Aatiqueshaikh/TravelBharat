const express = require("express");

const Place = require("../models/Place");
const protect = require("../middleware/authMiddleware");

const router = express.Router();

// GET all places
router.get("/", async (req, res) => {
  try {
    const places = await Place.find().sort({ name: 1 });

    res.status(200).json(places);
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch places",
      error: error.message,
    });
  }
});

// GET places by city slug
router.get("/city/:citySlug", async (req, res) => {
  try {
    const places = await Place.find({
      citySlug: req.params.citySlug,
    }).sort({ name: 1 });

    res.status(200).json(places);
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch places by city",
      error: error.message,
    });
  }
});

// GET single place by slug
router.get("/:slug", async (req, res) => {
  try {
    const place = await Place.findOne({
      slug: req.params.slug,
    });

    if (!place) {
      return res.status(404).json({
        message: "Place not found",
      });
    }

    res.status(200).json(place);
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch place",
      error: error.message,
    });
  }
});

// POST create new place
router.post("/", protect, async (req, res) => {
  try {
    const place = await Place.create(req.body);

    res.status(201).json({
      message: "Place created successfully",
      place,
    });
  } catch (error) {
    res.status(400).json({
      message: "Failed to create place",
      error: error.message,
    });
  }
});

// PUT update place
router.put("/:slug", protect, async (req, res) => {
  try {
    const place = await Place.findOneAndUpdate(
      { slug: req.params.slug },
      req.body,
      {
        new: true,
        runValidators: true,
      }
    );

    if (!place) {
      return res.status(404).json({
        message: "Place not found",
      });
    }

    res.status(200).json({
      message: "Place updated successfully",
      place,
    });
  } catch (error) {
    res.status(400).json({
      message: "Failed to update place",
      error: error.message,
    });
  }
});

// DELETE place
router.delete("/:slug", protect, async (req, res) => {
  try {
    const place = await Place.findOneAndDelete({
      slug: req.params.slug,
    });

    if (!place) {
      return res.status(404).json({
        message: "Place not found",
      });
    }

    res.status(200).json({
      message: "Place deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to delete place",
      error: error.message,
    });
  }
});

module.exports = router;