const metrics = [
  { key: "totalServices", label: "Total services", accent: "green" },
  { key: "activeServices", label: "Active services", accent: "blue" },
  { key: "totalDrills", label: "Recovery drills", accent: "violet" },
  {
    key: "totalRecoveryResults",
    label: "Recovery results",
    accent: "amber",
  },
  {
    key: "recoverySuccessRate",
    label: "Recovery success rate",
    accent: "green",
    format: (value) => `${Number(value || 0).toFixed(1)}%`,
  },
];

export default function OverviewMetrics({ overview }) {
  return (
    <section className="dashboard-metrics" aria-label="Dashboard overview">
      {metrics.map((metric) => (
        <article className="panel metric-card" key={metric.key}>
          <div className={`metric-accent ${metric.accent}`} />
          <div className="metric-label">{metric.label}</div>
          <div className="metric-value">
            {metric.format
              ? metric.format(overview?.[metric.key])
              : Number(overview?.[metric.key] || 0).toLocaleString()}
          </div>
          {metric.key === "totalServices" && (
            <div className="metric-hint">
              {Number(overview?.activeServices || 0).toLocaleString()} active
              services
            </div>
          )}
          {metric.key === "totalRecoveryResults" && (
            <div className="metric-hint">
              {Number(overview?.passedResults || 0).toLocaleString()} passed ·{" "}
              {Number(overview?.failedResults || 0).toLocaleString()} failed
            </div>
          )}
        </article>
      ))}
    </section>
  );
}
