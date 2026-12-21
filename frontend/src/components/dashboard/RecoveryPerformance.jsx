import DashboardSection from "./DashboardSection.jsx";

export default function RecoveryPerformance({ overview, loading, error }) {
  const passed = Number(overview?.passedResults || 0);
  const failed = Number(overview?.failedResults || 0);
  const total = passed + failed;
  const successRate = Number(overview?.recoverySuccessRate || 0);

  return (
    <DashboardSection
      title="Recovery performance"
      description="Results measured against service objectives"
      loading={loading}
      error={error}
      empty={total === 0 ? "Performance data will appear after a drill result is recorded." : null}
    >
      <div className="performance-summary">
        <div className="performance-rate">
          <strong>{successRate.toFixed(1)}%</strong>
          <span>success rate</span>
        </div>
        <div className="performance-details">
          <div className="performance-count passed">
            <span className="performance-dot" />
            <span>Passed</span>
            <strong>{passed.toLocaleString()}</strong>
          </div>
          <div className="performance-count failed">
            <span className="performance-dot" />
            <span>Failed</span>
            <strong>{failed.toLocaleString()}</strong>
          </div>
        </div>
      </div>
      <div
        className="performance-bar"
        role="img"
        aria-label={`${passed} passed and ${failed} failed results`}
      >
        <span style={{ width: `${total ? (passed / total) * 100 : 0}%` }} />
      </div>
    </DashboardSection>
  );
}
