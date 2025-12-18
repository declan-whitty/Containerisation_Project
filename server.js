const express = require("express");
const mongoose = require("mongoose");
require("dotenv").config();

const app = express();
const port = process.env.PORT || 3000;

// Middleware
app.use(express.json());

// MongoDB connection
mongoose
  .connect(process.env.MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => console.log("✅ Connected to MongoDB"))
  .catch((err) => {
    console.error("❌ MongoDB connection error:", err);
    process.exit(1); // Exit if DB connection fails
  });

// Define schema
const DataSchema = new mongoose.Schema({
  message: {
    type: String,
    required: true,
  },
});

const Data = mongoose.model("Data", DataSchema);

// Routes
app.get("/hello", (req, res) => {
  res.send("Hello World!");
});

app.post("/data", async (req, res) => {
  try {
    const { message } = req.body;
    if (!message) {
      return res.status(400).json({ error: "Message is required" });
    }

    const newData = new Data({ message });
    await newData.save();
    res.status(201).send("✅ Data saved successfully");
  } catch (err) {
    console.error("Error in POST /data:", err);
    res.status(500).send("❌ Failed to save data");
  }
});

app.get("/data", async (req, res) => {
  try {
    const allData = await Data.find();
    res.json(allData);
  } catch (err) {
    console.error("Error in GET /data:", err);
    res.status(500).send("❌ Failed to fetch data");
  }
});

// Healthcheck route (Optional but good for CI/CD and monitoring)
app.get("/status", (req, res) => {
  res.json({ status: "ok", timestamp: new Date().toISOString() });
});

// Start the server
app.listen(port, () => {
  console.log(`🚀 Server running on port ${port}`);
});
