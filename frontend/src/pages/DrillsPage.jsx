import { useState } from "react";
import { useNavigate } from "react-router-dom";
import DrillDetails from "../components/drills/DrillDetails.jsx";
import DrillForm from "../components/drills/DrillForm.jsx";
import DrillTable from "../components/drills/DrillTable.jsx";
import useDrills from "../hooks/useDrills.js";

export default function DrillsPage() {
  const navigate = useNavigate();
  const {
    drills,
    services,
    loading,
    servicesLoading,
    loadError,
    servicesError,
    mutating,
    mutationError,
    notice,
    setMutationError,
    setNotice,
    refreshDrills,
    refreshServices,
    schedule,
    transition,
  } = useDrills();
  const [formOpen, setFormOpen] = useState(false);
  const [selectedDrill, setSelectedDrill] = useState(null);

  function openForm() {
    setMutationError(null);
    setFormOpen(true);
    refreshServices();
  }

  async function submitForm(values) {
    const success = await schedule(values);
    if (success) setFormOpen(false);
  }

  async function changeStatus(drill, status) {
    await transition(drill, status);
  }

  function openResults(drill) {
    navigate(`/results?drill=${encodeURIComponent(drill._id)}`);
  }

  return (
    <div className="page-stack drills-page">
      <section className="page-heading">
        <div>
          <p className="eyebrow">RECOVERY OPERATIONS</p>
          <h1>Recovery drills</h1>
          <p className="page-description">
            Schedule recovery exercises, manage their lifecycle and review
            service context.
          </p>
        </div>
        <button className="button button-primary" onClick={openForm}>
          <span aria-hidden="true">+</span> Schedule drill
        </button>
      </section>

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
            <h2>Drill schedule</h2>
            <p>
              {loading
                ? "Loading recovery drills…"
                : `${drills.length} ${drills.length === 1 ? "drill" : "drills"} tracked`}
            </p>
          </div>
          <button
            className="button button-secondary button-compact"
            onClick={refreshDrills}
            disabled={loading}
          >
            Refresh
          </button>
        </div>

        {loading ? (
          <div className="service-state" role="status">
            <span className="loading-indicator" />
            Loading recovery drills…
          </div>
        ) : loadError ? (
          <div className="service-state service-state-error" role="alert">
            <p>{loadError.message || "Unable to load recovery drills."}</p>
            <button className="button button-secondary" onClick={refreshDrills}>
              Retry
            </button>
          </div>
        ) : drills.length === 0 ? (
          <div className="service-empty">
            <div className="empty-icon" aria-hidden="true">
              ◷
            </div>
            <h3>No recovery drills yet</h3>
            <p>Schedule an exercise to start tracking recovery readiness.</p>
            <button className="button button-primary" onClick={openForm}>
              Schedule drill
            </button>
          </div>
        ) : (
          <DrillTable
            drills={drills}
            busy={mutating}
            onDetails={setSelectedDrill}
            onTransition={changeStatus}
            onRecordResult={openResults}
          />
        )}
      </section>

      {formOpen && (
        <DrillForm
          services={services}
          servicesLoading={servicesLoading}
          servicesError={servicesError}
          submitting={mutating}
          apiError={mutationError}
          onRetryServices={refreshServices}
          onCancel={() => {
            if (!mutating) {
              setFormOpen(false);
              setMutationError(null);
            }
          }}
          onSubmit={submitForm}
        />
      )}

      {selectedDrill && (
        <DrillDetails
          drill={selectedDrill}
          onClose={() => setSelectedDrill(null)}
          onRecordResult={openResults}
        />
      )}
    </div>
  );
}
