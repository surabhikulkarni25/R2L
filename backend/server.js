// establish express --> LOAD EXPRESS
const express = require("express");
// establish application
const app = express();
// assign port
const PORT = 5000;

// import router
const healthRoutes = require("./routes/healthRoutes");

app.use(express.json());

// req and res for '/'
app.use("/api/health", healthRoutes);

// listen to the port
app.listen(PORT, () => {
  console.log(`Server is running on ${PORT}`);
});
