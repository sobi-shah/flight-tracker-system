const mongoose = require("mongoose");

const flightSchema = new mongoose.Schema({
  flightId: { type: String, required: true },
  airline: String,
  origin: String,
  destination: String,
  status: { type: String, default: "in-flight" },
  updates: [
    {
      latitude: Number,
      longitude: Number,
      altitude: Number,
      speed: Number,
      timestamp: { type: Date, default: Date.now }
    }
  ]
});

module.exports = mongoose.model("Flight", flightSchema);
