import InsightsList from "../components/insights/InsightsList.jsx";
import useInsights from "../hooks/useInsights.js";

export default function InsightsPage() {
  const { insights, loading, error, refresh } = useInsights();

  return (
    <div className="page-stack insights-page">
      <section className="page-heading">
        <div>
          <p className="eyebrow">RECOVERY OPERATIONS</p>
          <h1>Operational insights</h1>
          <p className="page-description">
            Deterministic signals generated from recovery records and drill
            data—not machine-learning predictions.
          </p>
        </div>
        <button
          type="button"
          className="button button-secondary"
          onClick={refresh}
          disabled={loading}
        >
          Refresh
        </button>
      </section>

      <section className="panel operational-insights-panel">
        <div className="registry-heading">
          <div>
            <h2>Current signals</h2>
            <p>
              Rule-based indicators help surface recovery readiness conditions.
            </p>
          </div>
          {!loading && !error && (
            <span className="insights-count">
              {insights.length} {insights.length === 1 ? "insight" : "insights"}
            </span>
          )}
        </div>

        {loading ? (
          <div className="service-state" role="status">
            <span className="loading-indicator" />
            Loading operational insights…
          </div>
        ) : error ? (
          <div className="service-state service-state-error" role="alert">
            <p>{error.message || "Unable to load operational insights."}</p>
            <button
              type="button"
              className="button button-secondary"
              onClick={refresh}
            >
              Retry
            </button>
          </div>
        ) : insights.length === 0 ? (
          <div className="service-empty">
            <div className="empty-icon" aria-hidden="true">
              ◉
            </div>
            <h3>No operational insights right now</h3>
            <p>
              Rule-based signals will appear as recovery records and drill data
              identify conditions worth attention.
            </p>
          </div>
        ) : (
          <InsightsList insights={insights} />
        )}
      </section>
    </div>
  );
}
