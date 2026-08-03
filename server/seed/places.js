const mongoose = require("mongoose");
const dotenv = require("dotenv");

const Place = require("../models/Place");
const places = require("./places.json");

dotenv.config();

const seedPlaces = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    console.log("MongoDB connected");

    // Remove existing places
    await Place.deleteMany();

    // Insert all places
    await Place.insertMany(places);

    console.log(`${places.length} places inserted successfully`);

    await mongoose.connection.close();

    console.log("Database connection closed");

    process.exit(0);
  } catch (error) {
    console.error("Places seeding failed:", error.message);

    await mongoose.connection.close();

    process.exit(1);
  }
};

seedPlaces();