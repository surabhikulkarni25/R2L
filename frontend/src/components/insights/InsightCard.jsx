const typeLabels = {
  no_completed_drill: "Drill coverage",
  failed_results: "Recovery outcome",
  repeated_failures: "Repeated failures",
  upcoming_drill: "Upcoming drill",
};

function formatType(type) {
  if (!type) return "Operational insight";
  if (typeLabels[type]) return typeLabels[type];
  return String(type)
    .split(/[_\s-]+/)
    .filter(Boolean)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

function formatSeverity(severity) {
  if (!severity) return "Unspecified";
  return String(severity).charAt(0).toUpperCase() + String(severity).slice(1);
}

function formatDate(value) {
  if (!value) return null;
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return null;
  return new Intl.DateTimeFormat(undefined, {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(date);
}

export default function InsightCard({ insight }) {
  const severity = String(insight.severity || "unspecified").toLowerCase();
  const severityClass = ["high", "medium", "low"].includes(severity)
    ? severity
    : "unspecified";
  const scheduledAt = formatDate(insight.drill?.scheduledAt);

  return (
    <article className={`operational-insight-card severity-${severityClass}`}>
      <span
        className={`operational-insight-indicator ${severityClass}`}
        aria-hidden="true"
      />
      <div className="operational-insight-content">
        <div className="operational-insight-heading">
          <div className="operational-insight-tags">
            <span className="operational-insight-type">
              {formatType(insight.type)}
            </span>
            <span className={`operational-insight-severity ${severityClass}`}>
              {formatSeverity(insight.severity)}
            </span>
          </div>
          <h2>{insight.title || "Operational insight"}</h2>
        </div>
        <p className="operational-insight-description">
          {insight.description || "No additional description is available."}
        </p>
        {(insight.service?.name || insight.drill?.name) && (
          <div className="operational-insight-context">
            {insight.service?.name && (
              <span>
                <strong>Service</strong> {insight.service.name}
              </span>
            )}
            {insight.drill?.name && (
              <span>
                <strong>Drill</strong> {insight.drill.name}
              </span>
            )}
            {scheduledAt && (
              <span>
                <strong>Scheduled</strong> {scheduledAt}
              </span>
            )}
          </div>
        )}
      </div>
    </article>
  );
}
