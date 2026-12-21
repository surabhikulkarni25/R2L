import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import ResultDetails from "../components/results/ResultDetails.jsx";
import ResultForm from "../components/results/ResultForm.jsx";
import ResultTable from "../components/results/ResultTable.jsx";
import useRecoveryResults from "../hooks/useRecoveryResults.js";

export default function RecoveryResultsPage() {
  const [searchParams] = useSearchParams();
  const requestedDrillId = searchParams.get("drill");
  const {
    results,
    drills,
    loading,
    drillsLoading,
    loadError,
    drillsError,
    submitting,
    mutationError,
    notice,
    setMutationError,
    setNotice,
    refreshResults,
    refreshDrills,
    submit,
  } = useRecoveryResults();
  const [formOpen, setFormOpen] = useState(Boolean(requestedDrillId));
  const [selectedResult, setSelectedResult] = useState(null);

  const eligibleDrills = useMemo(() => {
    const recordedDrillIds = new Set(
      results
        .map((result) =>
          typeof result.drill === "object" ? result.drill?._id : result.drill,
        )
        .filter(Boolean),
    );
    return drills.filter(
      (drill) =>
        drill.status === "Completed" &&
        !recordedDrillIds.has(drill._id),
    );
  }, [drills, results]);

  const requestedDrillIsEligible =
    Boolean(requestedDrillId) &&
    eligibleDrills.some((drill) => drill._id === requestedDrillId);

  function openForm() {
    setMutationError(null);
    setFormOpen(true);
  }

  async function submitForm(values) {
    const success = await submit(values);
    if (success) setFormOpen(false);
  }

  return (
    <div className="page-stack recovery-results-page">
      <section className="page-heading">
        <div>
          <p className="eyebrow">RECOVERY OPERATIONS</p>
          <h1>Recovery results</h1>
          <p className="page-description">
            Record completed-drill outcomes and review persisted recovery
            evaluations.
          </p>
        </div>
        <button className="button button-primary" onClick={openForm}>
          <span aria-hidden="true">+</span> Record result
        </button>
      </section>

      {requestedDrillId && !requestedDrillIsEligible && !drillsLoading && (
        <div className="service-page-error" role="status">
          The requested drill is not available for result recording. It may be
          incomplete, already have a result, or no longer exist.
        </div>
      )}

      {notice && (
        <div className="service-notice" role="status">
          <span>{notice}</span>
          <button
            type="button"
            className="notice-dismiss"
            onClick={() => setNotice("")}
            aria-label="Dismiss notification"
          >
            ×
          </button>
        </div>
      )}

      {mutationError && !formOpen && (
        <div className="service-page-error" role="alert">
          <span>{mutationError.message}</span>
          <button
            className="text-button"
            onClick={() => setMutationError(null)}
          >
            Dismiss
          </button>
        </div>
      )}

      <section className="panel registry-panel">
        <div className="registry-heading">
          <div>
            <h2>Recorded outcomes</h2>
            <p>
              {loading
                ? "Loading recovery results…"
                : `${results.length} ${results.length === 1 ? "result" : "results"} recorded`}
            </p>
          </div>
          <button
            className="button button-secondary button-compact"
            onClick={refreshResults}
            disabled={loading}
          >
            Refresh
          </button>
        </div>

        {loading ? (
          <div className="service-state" role="status">
            <span className="loading-indicator" />
            Loading recovery results…
          </div>
        ) : loadError ? (
          <div className="service-state service-state-error" role="alert">
            <p>{loadError.message || "Unable to load recovery results."}</p>
            <button className="button button-secondary" onClick={refreshResults}>
              Retry
            </button>
          </div>
        ) : results.length === 0 ? (
          <div className="service-empty">
            <div className="empty-icon" aria-hidden="true">
              ✓
            </div>
            <h3>No recovery results yet</h3>
            <p>Record an outcome for a completed recovery drill.</p>
            <button className="button button-primary" onClick={openForm}>
              Record result
            </button>
          </div>
        ) : (
          <ResultTable
            results={[...results].sort(
              (a, b) =>
                new Date(b.createdAt || 0).getTime() -
                new Date(a.createdAt || 0).getTime(),
            )}
            onDetails={setSelectedResult}
          />
        )}
      </section>

      {formOpen && (
        <ResultForm
          eligibleDrills={eligibleDrills}
          selectedDrillId={requestedDrillId}
          drillsLoading={drillsLoading}
          drillsError={drillsError}
          submitting={submitting}
          apiError={mutationError}
          onRetryDrills={refreshDrills}
          onCancel={() => {
            if (!submitting) {
              setFormOpen(false);
              setMutationError(null);
            }
          }}
          onSubmit={submitForm}
        />
      )}

      {selectedResult && (
        <ResultDetails
          result={selectedResult}
          onClose={() => setSelectedResult(null)}
        />
      )}
    </div>
  );
}
