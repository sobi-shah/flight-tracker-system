const mongoose = require("mongoose");

const flightLogSchema = new mongoose.Schema({
  flightId: String,
  airline: String,
  origin: String,
  destination: String,
  updates: [
    {
      latitude: Number,
      longitude: Number,
      altitude: Number,
      speed: Number,
      timestamp: Date
    }
  ],
  completedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("FlightLog", flightLogSchema);
