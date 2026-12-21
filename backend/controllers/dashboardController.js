const mongoose = require("mongoose");
const Service = require("../models/service");
const RecoveryDrill = require("../models/recoveryDrill");
const RecoveryResult = require("../models/recoveryResult");

const getDashboardOverview = async (req, res) => {
  try {
    const [
      totalServices,
      activeServices,
      drillStatusCounts,
      totalRecoveryResults,
      passedResults,
    ] = await Promise.all([
      Service.countDocuments(),
      Service.countDocuments({ isActive: true }),
      RecoveryDrill.aggregate([
        { $group: { _id: "$status", count: { $sum: 1 } } },
      ]),
      RecoveryResult.countDocuments(),
      RecoveryResult.countDocuments({ overallPassed: true }),
    ]);

    const drillsByStatus = Object.fromEntries(
      drillStatusCounts.map(({ _id, count }) => [_id, count]),
    );
    const totalDrills = drillStatusCounts.reduce(
      (total, { count }) => total + count,
      0,
    );
    const failedResults = totalRecoveryResults - passedResults;

    return res.status(200).json({
      success: true,
      message: "Dashboard overview retrieved successfully",
      data: {
        totalServices,
        activeServices,
        totalDrills,
        drillsByStatus,
        totalRecoveryResults,
        passedResults,
        failedResults,
        recoverySuccessRate:
          totalRecoveryResults === 0
            ? 0
            : Number(((passedResults / totalRecoveryResults) * 100).toFixed(2)),
      },
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to retrieve dashboard overview",
      error: error.message,
    });
  }
};

const getServiceReadiness = async (req, res) => {
  const { id } = req.params;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(400).json({
      success: false,
      message: "Invalid service ID",
      data: null,
    });
  }

  try {
    const service = await Service.findById(id);

    if (!service) {
      return res.status(404).json({
        success: false,
        message: "Service not found",
        data: null,
      });
    }

    const [drillsByStatus, results] = await Promise.all([
      RecoveryDrill.aggregate([
        { $match: { service: service._id } },
        { $group: { _id: "$status", count: { $sum: 1 } } },
      ]),
      RecoveryResult.find({ service: service._id })
        .sort({ createdAt: -1, _id: -1 })
        .populate("drill", "name type scheduledAt status"),
    ]);

    const drillCounts = Object.fromEntries(
      drillsByStatus.map(({ _id, count }) => [_id, count]),
    );
    const totalDrills = drillsByStatus.reduce(
      (total, { count }) => total + count,
      0,
    );
    const totalResults = results.length;
    const rtoPassedCount = results.filter((result) => result.rtoPassed).length;
    const rpoPassedCount = results.filter((result) => result.rpoPassed).length;
    const overallPassedCount = results.filter(
      (result) => result.overallPassed,
    ).length;
    const overallFailedCount = totalResults - overallPassedCount;

    const rate = (count) =>
      totalResults === 0 ? 0 : Number(((count / totalResults) * 100).toFixed(2));

    return res.status(200).json({
      success: true,
      message: "Service readiness retrieved successfully",
      data: {
        service: {
          _id: service._id,
          name: service.name,
          owner: service.owner,
          criticality: service.criticality,
          description: service.description,
          isActive: service.isActive,
          objectives: {
            rto: service.rto,
            rpo: service.rpo,
          },
        },
        drills: {
          total: totalDrills,
          byStatus: drillCounts,
        },
        recoveryResults: results,
        compliance: {
          resultCount: totalResults,
          rtoPassedCount,
          rtoFailedCount: totalResults - rtoPassedCount,
          rtoPassRate: rate(rtoPassedCount),
          rpoPassedCount,
          rpoFailedCount: totalResults - rpoPassedCount,
          rpoPassRate: rate(rpoPassedCount),
        },
        performance: {
          passedCount: overallPassedCount,
          failedCount: overallFailedCount,
          passRate: rate(overallPassedCount),
        },
      },
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to retrieve service readiness",
      error: error.message,
    });
  }
};

module.exports = { getDashboardOverview, getServiceReadiness };
