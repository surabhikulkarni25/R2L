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
  archiveService,
} = require("../controllers/serviceController");

router.get("/", getServices);
router.get("/:id", getServiceById);
router.post("/", validateService, createService);
router.patch("/:id", validateServiceUpdate, updateService);
router.delete("/:id", archiveService);

module.exports = router;
