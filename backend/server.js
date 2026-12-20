require("dotenv").config();

const express = require("express");
const connectDB = require("./config/db");

const app = express();

const PORT = process.env.PORT || 5000;

const healthRoutes = require("./routes/healthRoutes");
const serviceRoutes = require("./routes/serviceRoutes");

app.use(express.json());

app.use("/api/health", healthRoutes);
app.use("/api/services", serviceRoutes);

const startServer = async () => {
  await connectDB();

  app.listen(PORT, () => {
    console.log(`R2L server running on port ${PORT}`);
  });
};

startServer();
