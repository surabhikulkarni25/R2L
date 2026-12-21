const mongoose = require("mongoose");
const RecoveryResult = require("../models/recoveryResult");
const RecoveryDrill = require("../models/recoveryDrill");
const Service = require("../models/service");
const { evaluateRecoveryResult } = require("../services/recoveryResultEvaluator");

const createRecoveryResult = async (req, res) => {
  try {
    const { drill, actualRTO, actualRPO, notes } = req.body;

    if (!mongoose.Types.ObjectId.isValid(drill)) {
      return res.status(400).json({
        success: false,
        message: "Invalid recovery drill ID",
        data: null,
      });
    }

    const recoveryDrill = await RecoveryDrill.findById(drill);

    if (!recoveryDrill) {
      return res.status(404).json({
        success: false,
        message: "Recovery drill not found",
        data: null,
      });
    }

    if (recoveryDrill.status !== "Completed") {
      return res.status(409).json({
        success: false,
        message: "Recovery result can only be recorded for a completed drill",
        data: null,
      });
    }

    const existingResult = await RecoveryResult.findOne({ drill });
    if (existingResult) {
      return res.status(409).json({
        success: false,
        message: "A recovery result already exists for this drill",
        data: null,
      });
    }

    const service = await Service.findById(recoveryDrill.service);
    if (!service) {
      return res.status(404).json({
        success: false,
        message: "Referenced service not found",
        data: null,
      });
    }

    const evaluation = evaluateRecoveryResult(
      actualRTO,
      actualRPO,
      service.rto,
      service.rpo,
    );

    const result = await RecoveryResult.create({
      drill,
      service: service._id,
      actualRTO,
      actualRPO,
      targetRTO: service.rto,
      targetRPO: service.rpo,
      ...evaluation,
      ...(notes !== undefined ? { notes } : {}),
    });

    return res.status(201).json({
      success: true,
      message: "Recovery result created successfully",
      data: result,
    });
  } catch (error) {
    if (error && error.code === 11000) {
      return res.status(409).json({
        success: false,
        message: "A recovery result already exists for this drill",
        data: null,
      });
    }

    return res.status(500).json({
      success: false,
      message: "Failed to create recovery result",
      error: error.message,
    });
  }
};

const getRecoveryResults = async (req, res) => {
  try {
    const results = await RecoveryResult.find()
      .populate("drill")
      .populate("service", "name owner criticality rto rpo");

    return res.status(200).json({
      success: true,
      message: "Recovery results retrieved successfully",
      data: results,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to retrieve recovery results",
      error: error.message,
    });
  }
};

const getRecoveryResultById = async (req, res) => {
  const { id } = req.params;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(400).json({
      success: false,
      message: "Invalid recovery result ID",
      data: null,
    });
  }

  try {
    const result = await RecoveryResult.findById(id)
      .populate("drill")
      .populate("service", "name owner criticality rto rpo");

    if (!result) {
      return res.status(404).json({
        success: false,
        message: "Recovery result not found",
        data: null,
      });
    }

    return res.status(200).json({
      success: true,
      message: "Recovery result retrieved successfully",
      data: result,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to retrieve recovery result",
      error: error.message,
    });
  }
};

module.exports = {
  createRecoveryResult,
  getRecoveryResults,
  getRecoveryResultById,
};
