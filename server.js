const express = require("express");
const path = require("path");
const mongoose = require("mongoose");
const Flight = require("./models/Flight");
require("dotenv").config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

// ✅ Connect to MongoDB
mongoose
  .connect("mongodb://127.0.0.1:27017/flight_tracker")
  .then(() => console.log("✅ Connected to MongoDB"))
  .catch((err) => console.log("❌ MongoDB connection error:", err));

// ✅ POST API – simulate receiver data (radio signal)
// ✅ POST API – simulate receiver data (radio signal)
const FlightLog = require("./models/FlightLog");

app.post("/api/flights", async (req, res) => {
  try {
    const { flightId, latitude, longitude, altitude, speed, status } = req.body;

    let flight = await Flight.findOne({ flightId });

    if (!flight) {
      flight = new Flight({ flightId, status });
    }

    // Add update point
    flight.updates.push({ latitude, longitude, altitude, speed });
    flight.status = status || flight.status;

    // ✅ If flight has landed, move it to logs
    if (status && status.toLowerCase() === "landed") {
      const log = new FlightLog({
        flightId: flight.flightId,
        airline: flight.airline,
        origin: flight.origin,
        destination: flight.destination,
        updates: flight.updates,
      });

      await log.save();       // Save to logs collection
      await flight.deleteOne(); // Remove from active flights

      return res.json({
        message: `✈️ Flight ${flightId} landed — moved to logs successfully.`,
      });
    }

    await flight.save();
    res.json({ message: "✅ Flight data updated successfully" });
  } catch (err) {
    res.status(500).json({ error: "❌ Failed to add flight data", details: err });
  }
});


// ✅ GET API – track flight data
app.get("/api/flights/:flightId", async (req, res) => {
  try {
    const { flightId } = req.params;
    const flight = await Flight.findOne({ flightId });

    if (!flight) return res.status(404).json({ message: "Flight not found" });
    res.json(flight);
  } catch (err) {
    res.status(500).json({ error: "❌ Failed to fetch flight data" });
  }
});

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "map.html"));
});
// ✅ GET API – view all completed flights (logs)
app.get("/api/logs", async (req, res) => {
  try {
    const FlightLog = require("./models/FlightLog");
    const logs = await FlightLog.find();
    res.json(logs);
  } catch (err) {
    res.status(500).json({ error: "❌ Failed to fetch logs" });
  }
});


app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));
