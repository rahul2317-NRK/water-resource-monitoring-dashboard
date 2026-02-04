import express from "express";
import cors from "cors";
import axios from "axios";

console.log("Starting Node backend...");

const app = express();
app.use(cors());
app.use(express.json());

/**
 * Proxy route: React → Node → Flask
 */
app.post("/api/predict", async (req, res) => {
  try {
    const flaskResponse = await axios.post(
  "https://water-resource-monitoring-dashboard.onrender.com/predict",
  req.body

    );

    res.json(flaskResponse.data);
  } catch (error) {
    console.error("Error calling Flask:", error.message);
    res.status(500).json({ error: "ML service unavailable" });
  }
});

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Node server running on port ${PORT}`);
});
