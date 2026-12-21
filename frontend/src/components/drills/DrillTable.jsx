const transitions = {
  Scheduled: ["In Progress", "Cancelled"],
  "In Progress": ["Completed", "Cancelled"],
  Completed: [],
  Cancelled: [],
};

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

function statusClass(status) {
  return String(status || "unknown").toLowerCase().replace(/\s+/g, "-");
}

export { transitions };

export default function DrillTable({
  drills,
  busy,
  onDetails,
  onTransition,
  onRecordResult,
}) {
  return (
    <div className="drill-table-wrap">
      <table className="drill-table">
        <thead>
          <tr>
            <th>Recovery drill</th>
            <th>Service</th>
            <th>Type</th>
            <th>Scheduled</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {drills.map((drill) => {
            const actions = transitions[drill.status] || [];
            return (
              <tr key={drill._id}>
                <td data-label="Recovery drill">
                  <button
                    className="drill-name-link"
                    type="button"
                    onClick={() => onDetails(drill)}
                  >
                    {drill.name}
                  </button>
                  {drill.description && (
                    <span className="drill-description">{drill.description}</span>
                  )}
                </td>
                <td data-label="Service">
                  {drill.service?.name || "Service unavailable"}
                </td>
                <td data-label="Type">{drill.type}</td>
                <td data-label="Scheduled">{formatDate(drill.scheduledAt)}</td>
                <td data-label="Status">
                  <span className={`drill-status-badge ${statusClass(drill.status)}`}>
                    {drill.status}
                  </span>
                </td>
                <td data-label="Actions">
                  <div className="drill-actions">
                    <button
                      type="button"
                      className="text-button"
                      onClick={() => onDetails(drill)}
                      disabled={busy}
                    >
                      Details
                    </button>
                    {actions.map((status) => (
                      <button
                        key={status}
                        type="button"
                        className={`text-button ${status === "Cancelled" ? "drill-cancel-action" : ""}`}
                        onClick={() => onTransition(drill, status)}
                        disabled={busy}
                      >
                        {status === "In Progress"
                          ? "Start"
                          : status === "Completed"
                            ? "Complete"
                            : "Cancel"}
                      </button>
                    ))}
                    {drill.status === "Completed" && (
                      <button
                        type="button"
                        className="text-button"
                        onClick={() => onRecordResult(drill)}
                        disabled={busy}
                      >
                        Record result
                      </button>
                    )}
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
