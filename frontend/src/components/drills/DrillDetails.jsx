import { useCallback, useEffect, useState } from "react";
import { fetchDrill } from "../../services/drillApi.js";

function formatDate(value) {
  if (!value) return "—";
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? "—"
    : new Intl.DateTimeFormat(undefined, {
        dateStyle: "full",
        timeStyle: "short",
      }).format(date);
}

function formatMinutes(value) {
  const minutes = Number(value);
  return Number.isFinite(minutes) ? `${minutes.toLocaleString()} min` : "—";
}

export default function DrillDetails({ drill, onClose, onRecordResult }) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      setData(await fetchDrill(drill._id));
    } catch (requestError) {
      setError(requestError);
    } finally {
      setLoading(false);
    }
  }, [drill._id]);

  useEffect(() => {
    load();
  }, [load]);

  const service = data?.service;
  const isCompleted = data?.status === "Completed";

  return (
    <div className="service-modal-backdrop" role="presentation">
      <section
        className="readiness-modal drill-details-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="drill-details-title"
      >
        <header className="readiness-header">
          <div>
            <p className="eyebrow">RECOVERY DRILL</p>
            <h2 id="drill-details-title">{drill.name}</h2>
            <p className="form-description">
              Drill information and associated service objectives.
            </p>
          </div>
          <button
            className="icon-button"
            type="button"
            onClick={onClose}
            aria-label="Close drill details"
          >
            ×
          </button>
        </header>

        {loading ? (
          <div className="readiness-state" role="status">
            <span className="loading-indicator" />
            Loading drill details…
          </div>
        ) : error ? (
          <div className="readiness-state readiness-error" role="alert">
            <p>{error.message}</p>
            <button className="button button-secondary" onClick={load}>
              Retry
            </button>
          </div>
        ) : data ? (
          <>
            <div className="drill-detail-status">
              <span className={`drill-status-badge ${data.status.toLowerCase().replace(/\s+/g, "-")}`}>
                {data.status}
              </span>
              {isCompleted && (
                <span className="drill-eligible-label">
                  Eligible for recovery-result recording
                </span>
              )}
            </div>

            <section className="readiness-section">
              <div className="readiness-section-heading">
                <h3>Drill information</h3>
              </div>
              <dl className="drill-detail-grid">
                <div>
                  <dt>Drill name</dt>
                  <dd>{data.name}</dd>
                </div>
                <div>
                  <dt>Type</dt>
                  <dd>{data.type}</dd>
                </div>
                <div>
                  <dt>Scheduled</dt>
                  <dd>{formatDate(data.scheduledAt)}</dd>
                </div>
                <div>
                  <dt>Description</dt>
                  <dd>{data.description || "No description provided"}</dd>
                </div>
              </dl>
            </section>

            <section className="readiness-section">
              <div className="readiness-section-heading">
                <h3>Associated service</h3>
              </div>
              {service ? (
                <>
                  <div className="drill-detail-service-header">
                    <strong>{service.name}</strong>
                    <span className={`criticality-badge ${String(service.criticality || "medium").toLowerCase()}`}>
                      {service.criticality || "—"}
                    </span>
                  </div>
                  <dl className="drill-detail-grid service-objectives">
                    <div>
                      <dt>Owner</dt>
                      <dd>{service.owner || "—"}</dd>
                    </div>
                    <div>
                      <dt>Current RTO objective</dt>
                      <dd>{formatMinutes(service.rto)}</dd>
                    </div>
                    <div>
                      <dt>Current RPO objective</dt>
                      <dd>{formatMinutes(service.rpo)}</dd>
                    </div>
                  </dl>
                </>
              ) : (
                <div className="readiness-state">
                  Service details are unavailable. The service may have been
                  archived or removed.
                </div>
              )}
            </section>

            {isCompleted && (
              <div className="drill-result-callout">
                <div>
                  <strong>Ready for recovery results</strong>
                  <p>This completed drill can have its recovery outcome recorded.</p>
                </div>
                <button
                  type="button"
                  className="button button-primary"
                  onClick={() => onRecordResult(data)}
                >
                  Continue to results
                </button>
              </div>
            )}
          </>
        ) : null}
      </section>
    </div>
  );
}
