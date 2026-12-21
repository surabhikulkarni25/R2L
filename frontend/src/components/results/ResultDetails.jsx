import { useCallback, useEffect, useState } from "react";
import { fetchRecoveryResult } from "../../services/recoveryResultApi.js";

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

export default function ResultDetails({ result, onClose }) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      setData(await fetchRecoveryResult(result._id));
    } catch (requestError) {
      setError(requestError);
    } finally {
      setLoading(false);
    }
  }, [result._id]);

  useEffect(() => {
    load();
  }, [load]);

  return (
    <div className="service-modal-backdrop" role="presentation">
      <section
        className="readiness-modal result-details-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="result-details-title"
      >
        <header className="readiness-header">
          <div>
            <p className="eyebrow">RECOVERY RESULT</p>
            <h2 id="result-details-title">
              {result.drill?.name || "Result details"}
            </h2>
            <p className="form-description">
              Historical measurements and backend evaluation.
            </p>
          </div>
          <button
            className="icon-button"
            type="button"
            onClick={onClose}
            aria-label="Close result details"
          >
            ×
          </button>
        </header>

        {loading ? (
          <div className="readiness-state" role="status">
            <span className="loading-indicator" />
            Loading result details…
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
              <PassBadge passed={data.overallPassed} />
              <span className="result-recorded-label">
                Recorded {formatDate(data.createdAt)}
              </span>
            </div>

            <section className="readiness-section">
              <div className="readiness-section-heading">
                <h3>Drill and service</h3>
              </div>
              <dl className="drill-detail-grid">
                <div>
                  <dt>Drill</dt>
                  <dd>{data.drill?.name || "Drill unavailable"}</dd>
                </div>
                <div>
                  <dt>Drill type</dt>
                  <dd>{data.drill?.type || "—"}</dd>
                </div>
                <div>
                  <dt>Service</dt>
                  <dd>{data.service?.name || "Service unavailable"}</dd>
                </div>
                <div>
                  <dt>Owner</dt>
                  <dd>{data.service?.owner || "—"}</dd>
                </div>
              </dl>
            </section>

            <section className="readiness-section">
              <div className="readiness-section-heading">
                <h3>Actual versus target</h3>
                <span>Persisted snapshots</span>
              </div>
              <div className="result-comparison-grid">
                <div className="result-comparison-card">
                  <div className="result-comparison-heading">
                    <strong>RTO</strong>
                    <PassBadge passed={data.rtoPassed} />
                  </div>
                  <dl>
                    <div><dt>Actual</dt><dd>{formatMinutes(data.actualRTO)}</dd></div>
                    <div><dt>Target snapshot</dt><dd>{formatMinutes(data.targetRTO)}</dd></div>
                    <div><dt>Deviation</dt><dd>{formatDeviation(data.rtoDeviation)}</dd></div>
                  </dl>
                </div>
                <div className="result-comparison-card">
                  <div className="result-comparison-heading">
                    <strong>RPO</strong>
                    <PassBadge passed={data.rpoPassed} />
                  </div>
                  <dl>
                    <div><dt>Actual</dt><dd>{formatMinutes(data.actualRPO)}</dd></div>
                    <div><dt>Target snapshot</dt><dd>{formatMinutes(data.targetRPO)}</dd></div>
                    <div><dt>Deviation</dt><dd>{formatDeviation(data.rpoDeviation)}</dd></div>
                  </dl>
                </div>
              </div>
              <p className="result-deviation-explanation">
                Positive deviation means the actual period exceeded its target;
                negative deviation means it performed better than its target.
              </p>
            </section>

            <section className="readiness-section">
              <div className="readiness-section-heading">
                <h3>Notes</h3>
              </div>
              <p className="result-notes">
                {data.notes || "No notes were recorded."}
              </p>
            </section>
          </>
        ) : null}
      </section>
    </div>
  );
}
