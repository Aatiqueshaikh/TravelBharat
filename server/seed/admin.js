const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const dotenv = require("dotenv");

const Admin = require("../models/Admin");

dotenv.config();

const seedAdmin = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    console.log("MongoDB connected");

    const existingAdmin = await Admin.findOne({
      email: "admin@travelbharat.com",
    });

    if (existingAdmin) {
      console.log("Admin already exists");

      await mongoose.connection.close();
      console.log("Database connection closed");

      process.exit(0);
    }

    const hashedPassword = await bcrypt.hash(
      "TravelBharat@123",
      10
    );

    await Admin.create({
      name: "TravelBharat Admin",
      email: "admin@travelbharat.com",
      password: hashedPassword,
    });

    console.log("Admin created successfully");

    await mongoose.connection.close();

    console.log("Database connection closed");

    process.exit(0);
  } catch (error) {
    console.error("Admin seeding failed:", error.message);

    await mongoose.connection.close();

    process.exit(1);
  }
};

seedAdmin();