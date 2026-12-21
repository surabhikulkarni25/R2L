const express = require("express");

const {
  validateDrill,
  validateDrillStatus,
} = require("../middleware/validationDrill");
const {
  createDrill,
  getDrills,
  getDrillById,
  updateDrillStatus,
} = require("../controllers/drillController");

const router = express.Router();

router.get("/", getDrills);
router.get("/:id", getDrillById);
router.post("/", validateDrill, createDrill);
router.patch("/:id/status", validateDrillStatus, updateDrillStatus);

module.exports = router;
