const express = require("express");

const router = express.Router();

const {
  validateService,
  validateServiceUpdate,
} = require("../middleware/validationService");
const {
  createService,
  getServices,
  getServiceById,
  updateService,
} = require("../controllers/serviceController");

router.get("/", getServices);
router.get("/:id", getServiceById);
router.post("/", validateService, createService);
router.patch("/:id", validateServiceUpdate, updateService);

module.exports = router;
