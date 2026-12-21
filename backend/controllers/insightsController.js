const { generateDashboardInsights } = require("../services/dashboardInsights");

const getInsights = async (req, res) => {
  try {
    const insights = await generateDashboardInsights();

    return res.status(200).json({
      success: true,
      message: "Insights retrieved successfully",
      data: insights,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to retrieve insights",
      error: error.message,
    });
  }
};

module.exports = { getInsights };
