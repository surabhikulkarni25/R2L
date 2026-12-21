import DashboardSection from "./DashboardSection.jsx";

export default function OperationalInsights({ insights, loading, error }) {
  const items = Array.isArray(insights) ? insights : [];

  return (
    <DashboardSection
      title="Operational insights"
      description="Deterministic signals from your recovery data"
      loading={loading}
      error={error}
      empty={
        items.length === 0
          ? "No operational insights right now. New signals will appear as your recovery data grows."
          : null
      }
      className="insights-panel"
    >
      <div className="insights-list">
        {items.map((insight, index) => (
          <article
            className="insight-item"
            key={`${insight.type}-${insight.service?.id || "all"}-${insight.drill?.id || index}`}
          >
            <span
              className={`severity-indicator ${String(insight.severity || "low").toLowerCase()}`}
              aria-hidden="true"
            />
            <div className="insight-copy">
              <div className="insight-title-row">
                <h3>{insight.title}</h3>
                <span
                  className={`severity-label ${String(insight.severity || "low").toLowerCase()}`}
                >
                  {insight.severity || "Info"}
                </span>
              </div>
              <p>{insight.description}</p>
              {insight.service?.name && (
                <span className="insight-service">{insight.service.name}</span>
              )}
            </div>
          </article>
        ))}
      </div>
    </DashboardSection>
  );
}
