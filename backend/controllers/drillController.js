const mongoose = require("mongoose");
const RecoveryDrill = require("../models/recoveryDrill");
const Service = require("../models/service");

const getDrills = async (req, res) => {
  try {
    const drills = await RecoveryDrill.find().populate(
      "service",
      "name owner criticality rto rpo",
    );

    return res.status(200).json({
      success: true,
      message: "Recovery drills retrieved successfully",
      data: drills,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to retrieve recovery drills",
      error: error.message,
    });
  }
};

const getDrillById = async (req, res) => {
  const { id } = req.params;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(400).json({
      success: false,
      message: "Invalid recovery drill ID",
      data: null,
    });
  }

  try {
    const drill = await RecoveryDrill.findById(id).populate(
      "service",
      "name owner criticality rto rpo",
    );

    if (!drill) {
      return res.status(404).json({
        success: false,
        message: "Recovery drill not found",
        data: null,
      });
    }

    return res.status(200).json({
      success: true,
      message: "Recovery drill retrieved successfully",
      data: drill,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to retrieve recovery drill",
      error: error.message,
    });
  }
};

const updateDrillStatus = async (req, res) => {
  const { id } = req.params;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(400).json({
      success: false,
      message: "Invalid recovery drill ID",
      data: null,
    });
  }

  try {
    const drill = await RecoveryDrill.findById(id);

    if (!drill) {
      return res.status(404).json({
        success: false,
        message: "Recovery drill not found",
        data: null,
      });
    }

    const allowedTransitions = {
      Scheduled: ["In Progress", "Cancelled"],
      "In Progress": ["Completed", "Cancelled"],
      Completed: [],
      Cancelled: [],
    };

    const requestedStatus = req.body.status;
    if (!allowedTransitions[drill.status]?.includes(requestedStatus)) {
      return res.status(409).json({
        success: false,
        message: `Cannot transition recovery drill from ${drill.status} to ${requestedStatus}`,
        data: null,
      });
    }

    const updatedDrill = await RecoveryDrill.findOneAndUpdate(
      { _id: id, status: drill.status },
      { $set: { status: requestedStatus } },
      { new: true, runValidators: true },
    );

    if (!updatedDrill) {
      const currentDrill = await RecoveryDrill.findById(id);

      if (!currentDrill) {
        return res.status(404).json({
          success: false,
          message: "Recovery drill not found",
          data: null,
        });
      }

      return res.status(409).json({
        success: false,
        message: "Recovery drill status changed before the update could be applied",
        data: null,
      });
    }

    return res.status(200).json({
      success: true,
      message: "Recovery drill status updated successfully",
      data: updatedDrill,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to update recovery drill status",
      error: error.message,
    });
  }
};

const createDrill = async (req, res) => {
  try {
    const service = await Service.findOne({
      _id: req.body.service,
      isActive: true,
    });

    if (!service || service.isActive !== true) {
      return res.status(404).json({
        success: false,
        message: "Active service not found",
        data: null,
      });
    }

    const drill = await RecoveryDrill.create(req.body);

    return res.status(201).json({
      success: true,
      message: "Recovery drill created successfully",
      data: drill,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to create recovery drill",
      error: error.message,
    });
  }
};

module.exports = {
  createDrill,
  getDrills,
  getDrillById,
  updateDrillStatus,
};
