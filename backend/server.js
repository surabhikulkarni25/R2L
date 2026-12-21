require("dotenv").config();

const express = require("express");
const connectDB = require("./config/db");

const app = express();

const PORT = process.env.PORT || 5000;

const healthRoutes = require("./routes/healthRoutes");
const serviceRoutes = require("./routes/serviceRoutes");
const drillRoutes = require("./routes/drillRoutes");
const recoveryResultRoutes = require("./routes/recoveryResultRoutes");
const dashboardRoutes = require("./routes/dashboardRoutes");
const insightsRoutes = require("./routes/insightsRoutes");

app.use(express.json());

app.use("/api/health", healthRoutes);
app.use("/api/services", serviceRoutes);
app.use("/api/drills", drillRoutes);
app.use("/api/recovery-results", recoveryResultRoutes);
app.use("/api/dashboard", dashboardRoutes);
app.use("/api/insights", insightsRoutes);

const startServer = async () => {
  await connectDB();

  app.listen(PORT, () => {
    console.log(`R2L server running on port ${PORT}`);
  });
};

startServer();
