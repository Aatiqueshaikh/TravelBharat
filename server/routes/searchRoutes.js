const express = require("express");

const State = require("../models/State");
const City = require("../models/City");
const Place = require("../models/Place");

const router = express.Router();

// GET search results
// Example: /api/search?q=jaipur
router.get("/", async (req, res) => {
  try {
    const query = req.query.q?.trim();

    if (!query) {
      return res.status(200).json({
        states: [],
        cities: [],
        places: [],
      });
    }

    const regex = new RegExp(query, "i");

    const [states, cities, places] = await Promise.all([
      State.find({
        $or: [
          { name: regex },
          { capital: regex },
          { description: regex },
        ],
      }).sort({ name: 1 }),

      City.find({
        $or: [
          { name: regex },
          { description: regex },
        ],
      }).sort({ name: 1 }),

      Place.find({
        $or: [
          { name: regex },
          { category: regex },
          { description: regex },
          { location: regex },
        ],
      }).sort({ name: 1 }),
    ]);

    res.status(200).json({
      states,
      cities,
      places,
    });
  } catch (error) {
    console.error("Search failed:", error);

    res.status(500).json({
      message: "Search failed",
      error: error.message,
    });
  }
});

module.exports = router;