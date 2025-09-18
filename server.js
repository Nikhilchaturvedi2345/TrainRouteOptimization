const express = require("express");
const bodyParser = require("body-parser");
const morgan = require("morgan");

const trainRoutes = require("./routes/trains");
const optimizationRoutes = require("./routes/optimization");
const disruptionRoutes = require("./routes/disruptions");

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(bodyParser.json());
app.use(morgan("dev"));

// Routes
app.use("/api/trains", trainRoutes);
app.use("/api/optimization", optimizationRoutes);
app.use("/api/disruptions", disruptionRoutes);

app.get("/", (req, res) => {
  res.send("🚆 Rail Optimizer Server is running...");
});

app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
});
