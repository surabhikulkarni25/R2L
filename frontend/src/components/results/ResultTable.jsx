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

function formatMinutes(value) {
  const number = Number(value);
  return Number.isFinite(number) ? `${number.toLocaleString()} min` : "—";
}

function formatDeviation(value) {
  const number = Number(value);
  if (!Number.isFinite(number)) return "—";
  return `${number > 0 ? "+" : ""}${number.toLocaleString()} min`;
}

function PassBadge({ passed }) {
  return (
    <span className={`result-pass-badge ${passed ? "passed" : "failed"}`}>
      {passed ? "Passed" : "Failed"}
    </span>
  );
}

export default function ResultTable({ results, onDetails }) {
  return (
    <div className="result-table-wrap">
      <table className="result-table">
        <thead>
          <tr>
            <th>Drill / service</th>
            <th>RTO</th>
            <th>RPO</th>
            <th>Outcome</th>
            <th>Recorded</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {results.map((result) => (
            <tr key={result._id}>
              <td data-label="Drill / service">
                <button
                  type="button"
                  className="drill-name-link"
                  onClick={() => onDetails(result)}
                >
                  {result.drill?.name || "Drill unavailable"}
                </button>
                <span className="drill-description">
                  {result.service?.name || "Service unavailable"}
                  {result.drill?.type ? ` · ${result.drill.type}` : ""}
                </span>
              </td>
              <td data-label="RTO">
                <strong>{formatMinutes(result.actualRTO)}</strong>
                <span className="result-target">
                  Target {formatMinutes(result.targetRTO)}
                </span>
                <span className="result-deviation">
                  Deviation {formatDeviation(result.rtoDeviation)}
                </span>
                <PassBadge passed={result.rtoPassed} />
              </td>
              <td data-label="RPO">
                <strong>{formatMinutes(result.actualRPO)}</strong>
                <span className="result-target">
                  Target {formatMinutes(result.targetRPO)}
                </span>
                <span className="result-deviation">
                  Deviation {formatDeviation(result.rpoDeviation)}
                </span>
                <PassBadge passed={result.rpoPassed} />
              </td>
              <td data-label="Outcome">
                <PassBadge passed={result.overallPassed} />
              </td>
              <td data-label="Recorded">{formatDate(result.createdAt)}</td>
              <td data-label="Actions">
                <button
                  type="button"
                  className="text-button"
                  onClick={() => onDetails(result)}
                >
                  Details
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
