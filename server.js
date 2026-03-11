// Import required packages
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

// Import Emergency model
const Emergency = require("./models/Emergency");

// Create Express app
const app = express();
app.use(express.json());
app.use(cors());
const apiRoutes = require('./routes/api');
app.use('/api', apiRoutes);

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log("SUCCESS: Connected to the MongoDB Metaverse Database!");
  })
  .catch((error) => {
    console.log("ERROR: Could not connect to database.", error);
  });

// Test route
app.get("/", (req, res) => {
  res.send("Emergency Response Backend is Running 🚑");
});

// POST API to save emergency report
app.post("/report", async (req, res) => {
  try {
    const newEmergency = new Emergency(req.body);
    const savedEmergency = await newEmergency.save();

    res.status(201).json(savedEmergency);
  } catch (error) {
    res.status(500).json({
      message: "Error saving emergency report",
      error: error
    });
  }
});

// Start the server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server is running and listening on port ${PORT}`);
});