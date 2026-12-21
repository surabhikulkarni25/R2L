import DashboardSection from "./DashboardSection.jsx";

function formatDuration(value) {
  const minutes = Number(value);
  return Number.isFinite(minutes) ? `${minutes.toLocaleString()} min` : "—";
}

function formatDate(value) {
  if (!value) return "—";
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? "—"
    : new Intl.DateTimeFormat(undefined, {
        dateStyle: "medium",
        timeStyle: "short",
      }).format(date);
}

export default function RecentRecoveryActivity({ results, loading, error }) {
  const recentResults = [...(Array.isArray(results) ? results : [])]
    .sort((a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0))
    .slice(0, 6);

  return (
    <DashboardSection
      title="Recent recovery activity"
      description="Latest recorded recovery results"
      loading={loading}
      error={error}
      empty={
        recentResults.length === 0
          ? "No recovery results have been recorded yet."
          : null
      }
      className="activity-panel"
    >
      <div className="activity-table-wrap">
        <table className="activity-table">
          <thead>
            <tr>
              <th>Service / drill</th>
              <th>Actual RTO / RPO</th>
              <th>Target RTO / RPO</th>
              <th>Outcome</th>
              <th>Recorded</th>
            </tr>
          </thead>
          <tbody>
            {recentResults.map((result, index) => (
              <tr key={result._id || `${result.createdAt || "result"}-${index}`}>
                <td>
                  <strong>{result.service?.name || "Service unavailable"}</strong>
                  <span>{result.drill?.name || "Drill unavailable"}</span>
                </td>
                <td>
                  <span>{formatDuration(result.actualRTO)}</span>
                  <small>{formatDuration(result.actualRPO)}</small>
                </td>
                <td>
                  <span>{formatDuration(result.targetRTO)}</span>
                  <small>{formatDuration(result.targetRPO)}</small>
                </td>
                <td>
                  <span
                    className={`result-badge ${result.overallPassed ? "passed" : "failed"}`}
                  >
                    {result.overallPassed ? "Passed" : "Failed"}
                  </span>
                </td>
                <td className="activity-date">{formatDate(result.createdAt)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </DashboardSection>
  );
}
