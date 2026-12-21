const Service = require("../models/service");
const RecoveryDrill = require("../models/recoveryDrill");
const RecoveryResult = require("../models/recoveryResult");

async function generateDashboardInsights(now = new Date()) {
  const horizon = new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000);
  const [priorityServices, completedServices, results, upcomingDrills] =
    await Promise.all([
      Service.find({
        isActive: true,
        criticality: { $in: ["Critical", "High"] },
      }).select("_id name criticality"),
      RecoveryDrill.distinct("service", { status: "Completed" }),
      RecoveryResult.find()
        .sort({ createdAt: -1, _id: -1 })
        .populate("service", "name criticality isActive"),
      RecoveryDrill.find({
        status: "Scheduled",
        scheduledAt: { $gte: now, $lte: horizon },
      })
        .sort({ scheduledAt: 1 })
        .populate("service", "name isActive"),
    ]);

  const completedServiceIds = new Set(
    completedServices.map((serviceId) => serviceId.toString()),
  );
  const insights = [];

  for (const service of priorityServices) {
    if (!completedServiceIds.has(service._id.toString())) {
      insights.push({
        type: "no_completed_drill",
        severity: service.criticality === "Critical" ? "high" : "medium",
        title: "No completed recovery drill",
        description: `${service.name} has no completed recovery drills.`,
        service: { id: service._id, name: service.name },
      });
    }
  }

  const resultsByService = new Map();
  for (const result of results) {
    if (!result.service) continue;

    const serviceId = result.service._id.toString();
    if (!resultsByService.has(serviceId)) {
      resultsByService.set(serviceId, []);
    }
    resultsByService.get(serviceId).push(result);
  }

  for (const [serviceId, serviceResults] of resultsByService) {
    const service = serviceResults[0].service;
    const failedResults = serviceResults.filter(
      (result) => result.overallPassed === false,
    );

    if (failedResults.length > 0) {
      insights.push({
        type: "failed_results",
        severity: service.criticality === "Critical" ? "high" : "medium",
        title: "Recovery objective missed",
        description: `${service.name} has ${failedResults.length} failed recovery result${failedResults.length === 1 ? "" : "s"}.`,
        service: { id: serviceId, name: service.name },
      });
    }

    const recentResults = serviceResults.slice(0, 3);
    const recentFailures = recentResults.filter(
      (result) => result.overallPassed === false,
    );

    if (recentFailures.length >= 2) {
      insights.push({
        type: "repeated_failures",
        severity: "high",
        title: "Repeated recovery objective failures",
        description: `${service.name} has ${recentFailures.length} failed recovery results among its latest ${recentResults.length} results.`,
        service: { id: serviceId, name: service.name },
      });
    }
  }

  for (const drill of upcomingDrills) {
    if (!drill.service || drill.service.isActive !== true) continue;

    insights.push({
      type: "upcoming_drill",
      severity: "medium",
      title: "Upcoming recovery drill",
      description: `${drill.name} is scheduled for ${drill.scheduledAt.toISOString()}.`,
      service: { id: drill.service._id, name: drill.service.name },
      drill: {
        id: drill._id,
        name: drill.name,
        scheduledAt: drill.scheduledAt,
      },
    });
  }

  return insights;
}

module.exports = { generateDashboardInsights };
