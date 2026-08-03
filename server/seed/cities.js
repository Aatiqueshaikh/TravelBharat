const mongoose = require("mongoose");
const dotenv = require("dotenv");

const City = require("../models/City");
const cities = require("./cities.json");

dotenv.config();

const seedCities = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    console.log("MongoDB connected");

    await City.deleteMany();

    await City.insertMany(cities);

    console.log(`${cities.length} cities inserted successfully`);

    await mongoose.connection.close();

    console.log("Database connection closed");

    process.exit(0);
  } catch (error) {
    console.error("City seeding failed:", error.message);

    await mongoose.connection.close();

    process.exit(1);
  }
};

seedCities();