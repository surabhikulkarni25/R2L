import DashboardSection from "../components/dashboard/DashboardSection.jsx";
import DrillStatusBreakdown from "../components/dashboard/DrillStatusBreakdown.jsx";
import OperationalInsights from "../components/dashboard/OperationalInsights.jsx";
import OverviewMetrics from "../components/dashboard/OverviewMetrics.jsx";
import RecentRecoveryActivity from "../components/dashboard/RecentRecoveryActivity.jsx";
import RecoveryPerformance from "../components/dashboard/RecoveryPerformance.jsx";
import useDashboardData from "../hooks/useDashboardData.js";

export default function DashboardPage() {
  const { overview, results, insights } = useDashboardData();

  return (
    <div className="page-stack">
      <section className="page-heading">
        <div>
          <p className="eyebrow">OVERVIEW</p>
          <h1>Recovery readiness</h1>
          <p className="page-description">
            A live view of service resilience and recovery performance across
            your organization.
          </p>
        </div>
        <div className="dashboard-live-label">
          <span className="live-dot" />
          Live operational data
        </div>
      </section>

      <DashboardSection
        title="Service and recovery overview"
        description="Key registry and outcome metrics"
        loading={overview.loading}
        error={overview.error}
        className="metrics-section"
      >
        <OverviewMetrics overview={overview.data} />
      </DashboardSection>

      <section className="dashboard-panels-grid">
        <DrillStatusBreakdown
          overview={overview.data}
          loading={overview.loading}
          error={overview.error}
        />
        <RecoveryPerformance
          overview={overview.data}
          loading={overview.loading}
          error={overview.error}
        />
      </section>

      <RecentRecoveryActivity
        results={results.data}
        loading={results.loading}
        error={results.error}
      />

      <OperationalInsights
        insights={insights.data}
        loading={insights.loading}
        error={insights.error}
      />
    </div>
  );
}
