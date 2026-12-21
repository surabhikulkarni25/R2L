const express = require("express");

const {
  validateRecoveryResult,
} = require("../middleware/validationRecoveryResult");
const {
  createRecoveryResult,
  getRecoveryResults,
  getRecoveryResultById,
} = require("../controllers/recoveryResultController");

const router = express.Router();

router.post("/", validateRecoveryResult, createRecoveryResult);
router.get("/", getRecoveryResults);
router.get("/:id", getRecoveryResultById);

module.exports = router;
