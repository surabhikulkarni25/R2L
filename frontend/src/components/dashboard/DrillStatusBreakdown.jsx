import DashboardSection from "./DashboardSection.jsx";

const statuses = [
  { key: "Scheduled", color: "scheduled" },
  { key: "In Progress", color: "in-progress" },
  { key: "Completed", color: "completed" },
  { key: "Cancelled", color: "cancelled" },
];

export default function DrillStatusBreakdown({ overview, loading, error }) {
  const drillsByStatus = overview?.drillsByStatus || {};
  const total = statuses.reduce(
    (sum, status) => sum + Number(drillsByStatus[status.key] || 0),
    0,
  );

  return (
    <DashboardSection
      title="Recovery drill status"
      description="Current lifecycle distribution"
      loading={loading}
      error={error}
      empty={total === 0 ? "No recovery drills have been recorded yet." : null}
    >
      <div className="status-breakdown">
        <div
          className="status-bar"
          role="img"
          aria-label={`Drill status distribution, ${total} total`}
        >
          {statuses.map(({ key, color }) => {
            const count = Number(drillsByStatus[key] || 0);
            return count > 0 ? (
              <span
                key={key}
                className={`status-segment ${color}`}
                style={{ width: `${(count / total) * 100}%` }}
                title={`${key}: ${count}`}
              />
            ) : null;
          })}
        </div>
        <div className="status-legend">
          {statuses.map(({ key, color }) => (
            <div className="status-legend-item" key={key}>
              <span className={`legend-dot ${color}`} />
              <span className="legend-name">{key}</span>
              <strong>{Number(drillsByStatus[key] || 0).toLocaleString()}</strong>
            </div>
          ))}
        </div>
      </div>
    </DashboardSection>
  );
}
