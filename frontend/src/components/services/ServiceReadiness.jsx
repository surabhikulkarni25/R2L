import { useCallback, useEffect, useState } from "react";
import { fetchServiceReadiness } from "../../services/serviceApi.js";

const statuses = ["Scheduled", "In Progress", "Completed", "Cancelled"];

function formatDate(value) {
  if (!value) return "—";
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? "—"
    : new Intl.DateTimeFormat(undefined, { dateStyle: "medium" }).format(date);
}

function formatMinutes(value) {
  const minutes = Number(value);
  return Number.isFinite(minutes) ? `${minutes.toLocaleString()} min` : "—";
}

export default function ServiceReadiness({ service, onClose }) {
  const [readiness, setReadiness] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      setReadiness(await fetchServiceReadiness(service._id));
    } catch (requestError) {
      setError(requestError);
    } finally {
      setLoading(false);
    }
  }, [service._id]);

  useEffect(() => {
    load();
  }, [load]);

  const drillCounts = readiness?.drills?.byStatus || {};
  const results = Array.isArray(readiness?.recoveryResults)
    ? readiness.recoveryResults
    : [];
  const serviceDetails = readiness?.service;
  const compliance = readiness?.compliance || {};
  const performance = readiness?.performance || {};

  return (
    <div className="service-modal-backdrop" role="presentation">
      <section
        className="readiness-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="readiness-title"
      >
        <header className="readiness-header">
          <div>
            <p className="eyebrow">SERVICE READINESS</p>
            <h2 id="readiness-title">{service.name}</h2>
            <p className="form-description">
              Recovery objectives, drill coverage and historical performance.
            </p>
          </div>
          <button
            className="icon-button"
            type="button"
            onClick={onClose}
            aria-label="Close readiness"
          >
            ×
          </button>
        </header>

        {loading ? (
          <div className="readiness-state" role="status">
            Loading readiness…
          </div>
        ) : error ? (
          <div className="readiness-state readiness-error" role="alert">
            <p>{error.message}</p>
            <button className="button button-secondary" onClick={load}>
              Retry
            </button>
          </div>
        ) : readiness ? (
          <>
            <div className="readiness-overview">
              <div className="readiness-service-meta">
                <span>{serviceDetails?.owner || "Owner unavailable"}</span>
                <span
                  className={`criticality-badge ${String(serviceDetails?.criticality || "medium").toLowerCase()}`}
                >
                  {serviceDetails?.criticality || "—"}
                </span>
                {serviceDetails?.isActive === false && (
                  <span className="archived-badge">Archived</span>
                )}
              </div>
              <div className="readiness-objectives">
                <div>
                  <span>Current RTO objective</span>
                  <strong>{formatMinutes(serviceDetails?.objectives?.rto)}</strong>
                </div>
                <div>
                  <span>Current RPO objective</span>
                  <strong>{formatMinutes(serviceDetails?.objectives?.rpo)}</strong>
                </div>
              </div>
            </div>

            <section className="readiness-section">
              <div className="readiness-section-heading">
                <h3>Drill coverage</h3>
                <span>{readiness.drills?.total || 0} total</span>
              </div>
              <div className="readiness-status-grid">
                {statuses.map((status) => (
                  <div className="readiness-status-card" key={status}>
                    <span>{status}</span>
                    <strong>{Number(drillCounts[status] || 0)}</strong>
                  </div>
                ))}
              </div>
            </section>

            <section className="readiness-section">
              <div className="readiness-section-heading">
                <h3>Objective compliance</h3>
                <span>{compliance.resultCount || 0} results</span>
              </div>
              <div className="readiness-compliance-grid">
                <div className="compliance-card">
                  <span>RTO pass rate</span>
                  <strong>{Number(compliance.rtoPassRate || 0).toFixed(1)}%</strong>
                  <small>
                    {compliance.rtoPassedCount || 0} passed ·{" "}
                    {compliance.rtoFailedCount || 0} failed
                  </small>
                </div>
                <div className="compliance-card">
                  <span>RPO pass rate</span>
                  <strong>{Number(compliance.rpoPassRate || 0).toFixed(1)}%</strong>
                  <small>
                    {compliance.rpoPassedCount || 0} passed ·{" "}
                    {compliance.rpoFailedCount || 0} failed
                  </small>
                </div>
                <div className="compliance-card overall">
                  <span>Overall performance</span>
                  <strong>{Number(performance.passRate || 0).toFixed(1)}%</strong>
                  <small>
                    {performance.passedCount || 0} passed ·{" "}
                    {performance.failedCount || 0} failed
                  </small>
                </div>
              </div>
            </section>

            <section className="readiness-section">
              <div className="readiness-section-heading">
                <h3>Recovery result history</h3>
                <span>{results.length} records</span>
              </div>
              {results.length === 0 ? (
                <div className="readiness-state">
                  No recovery results have been recorded for this service.
                </div>
              ) : (
                <div className="readiness-history-wrap">
                  <table className="readiness-history">
                    <thead>
                      <tr>
                        <th>Drill</th>
                        <th>Actual RTO / target</th>
                        <th>Actual RPO / target</th>
                        <th>Overall</th>
                        <th>Recorded</th>
                      </tr>
                    </thead>
                    <tbody>
                      {results.map((result, index) => (
                        <tr key={result._id || `${result.createdAt}-${index}`}>
                          <td>
                            <strong>{result.drill?.name || "Drill"}</strong>
                            <span>{result.drill?.type || "—"}</span>
                          </td>
                          <td>
                            {formatMinutes(result.actualRTO)}
                            <small>Target {formatMinutes(result.targetRTO)}</small>
                          </td>
                          <td>
                            {formatMinutes(result.actualRPO)}
                            <small>Target {formatMinutes(result.targetRPO)}</small>
                          </td>
                          <td>
                            <span
                              className={`result-badge ${result.overallPassed ? "passed" : "failed"}`}
                            >
                              {result.overallPassed ? "Passed" : "Failed"}
                            </span>
                          </td>
                          <td>{formatDate(result.createdAt)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </section>
          </>
        ) : null}
      </section>
    </div>
  );
}
