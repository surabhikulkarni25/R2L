import { useState } from "react";
import ServiceForm from "../components/services/ServiceForm.jsx";
import ServiceReadiness from "../components/services/ServiceReadiness.jsx";
import ServiceTable from "../components/services/ServiceTable.jsx";
import useServices from "../hooks/useServices.js";

export default function ServicesPage() {
  const {
    services,
    loading,
    loadError,
    saving,
    mutationError,
    notice,
    setMutationError,
    setNotice,
    refresh,
    save,
    archive,
  } = useServices();
  const [formService, setFormService] = useState(null);
  const [formOpen, setFormOpen] = useState(false);
  const [readinessService, setReadinessService] = useState(null);

  function openCreateForm() {
    setMutationError(null);
    setFormService(null);
    setFormOpen(true);
  }

  function openEditForm(service) {
    setMutationError(null);
    setFormService(service);
    setFormOpen(true);
  }

  async function submitForm(values) {
    const success = await save(values, formService?._id);
    if (success) setFormOpen(false);
  }

  async function confirmArchive(service) {
    const confirmed = window.confirm(
      `Archive "${service.name}"? It will be removed from the active service list, but its recovery history will be preserved.`,
    );
    if (confirmed) await archive(service);
  }

  return (
    <div className="page-stack services-page">
      <section className="page-heading">
        <div>
          <p className="eyebrow">OPERATIONS</p>
          <h1>Service registry</h1>
          <p className="page-description">
            Manage service ownership and recovery objectives, and review
            readiness history.
          </p>
        </div>
        <button className="button button-primary" onClick={openCreateForm}>
          <span aria-hidden="true">+</span> Add service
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
            <h2>Active services</h2>
            <p>
              {loading
                ? "Loading service inventory…"
                : `${services.length} ${services.length === 1 ? "service" : "services"} registered`}
            </p>
          </div>
          <button
            className="button button-secondary button-compact"
            onClick={refresh}
            disabled={loading}
          >
            Refresh
          </button>
        </div>

        {loading ? (
          <div className="service-state" role="status">
            <span className="loading-indicator" />
            Loading active services…
          </div>
        ) : loadError ? (
          <div className="service-state service-state-error" role="alert">
            <p>{loadError.message || "Unable to load services."}</p>
            <button className="button button-secondary" onClick={refresh}>
              Retry
            </button>
          </div>
        ) : services.length === 0 ? (
          <div className="service-empty">
            <div className="empty-icon" aria-hidden="true">
              ▤
            </div>
            <h3>No active services yet</h3>
            <p>Add your first service to start tracking recovery readiness.</p>
            <button className="button button-primary" onClick={openCreateForm}>
              Add service
            </button>
          </div>
        ) : (
          <ServiceTable
            services={services}
            busy={saving}
            onEdit={openEditForm}
            onArchive={confirmArchive}
            onReadiness={setReadinessService}
          />
        )}
      </section>

      {formOpen && (
        <ServiceForm
          key={formService?._id || "create"}
          service={formService}
          saving={saving}
          apiError={mutationError}
          onCancel={() => {
            if (!saving) {
              setFormOpen(false);
              setMutationError(null);
            }
          }}
          onSubmit={submitForm}
        />
      )}

      {readinessService && (
        <ServiceReadiness
          service={readinessService}
          onClose={() => setReadinessService(null)}
        />
      )}
    </div>
  );
}
