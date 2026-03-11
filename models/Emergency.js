const mongoose = require("mongoose");

const EmergencySchema = new mongoose.Schema({
  reporterName: {
    type: String,
    required: true
  },
  location: {
    type: String,
    required: true
  },
  emergencyType: {
    type: String,
    required: true
  },
  description: {
    type: String
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model("Emergency", EmergencySchema);