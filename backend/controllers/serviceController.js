const mongoose = require("mongoose");
const Service = require("../models/service");

const getServices = async (req, res) => {
  try {
    const services = await Service.find({ isActive: true });

    return res.status(200).json({
      success: true,
      message: "Services retrieved successfully",
      data: services,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to retrieve services",
      error: error.message,
    });
  }
};

const getServiceById = async (req, res) => {
  const { id } = req.params;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(400).json({
      success: false,
      message: "Invalid service ID",
      data: null,
    });
  }

  try {
    const service = await Service.findOne({ _id: id, isActive: true });

    if (!service) {
      return res.status(404).json({
        success: false,
        message: "Service not found",
        data: null,
      });
    }

    return res.status(200).json({
      success: true,
      message: "Service retrieved successfully",
      data: service,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to retrieve service",
      error: error.message,
    });
  }
};

const updateService = async (req, res) => {
  const { id } = req.params;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(400).json({
      success: false,
      message: "Invalid service ID",
      data: null,
    });
  }

  try {
    const service = await Service.findOneAndUpdate(
      { _id: id, isActive: true },
      req.body,
      {
        new: true,
        runValidators: true,
      },
    );

    if (!service) {
      return res.status(404).json({
        success: false,
        message: "Service not found",
        data: null,
      });
    }

    return res.status(200).json({
      success: true,
      message: "Service updated successfully",
      data: service,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to update service",
      error: error.message,
    });
  }
};

const archiveService = async (req, res) => {
  const { id } = req.params;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(400).json({
      success: false,
      message: "Invalid service ID",
      data: null,
    });
  }

  try {
    const service = await Service.findOneAndUpdate(
      { _id: id, isActive: true },
      { isActive: false },
      { new: true },
    );

    if (!service) {
      return res.status(404).json({
        success: false,
        message: "Service not found",
        data: null,
      });
    }

    return res.status(200).json({
      success: true,
      message: "Service archived successfully",
      data: service,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to archive service",
      error: error.message,
    });
  }
};

const createService = async (req, res) => {
  try {
    const service = await Service.create(req.body);

    res.status(201).json({
      success: true,
      message: "Service created successfully",
      data: service,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to create service",
      error: error.message,
    });
  }
};

module.exports = {
  createService,
  getServices,
  getServiceById,
  updateService,
  archiveService,
};
