const express = require("express");
const {
  getDashboardOverview,
  getServiceReadiness,
} = require("../controllers/dashboardController");

const router = express.Router();

router.get("/overview", getDashboardOverview);
router.get("/services/:id", getServiceReadiness);

module.exports = router;
