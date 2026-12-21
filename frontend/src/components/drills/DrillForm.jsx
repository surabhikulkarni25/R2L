import { useState } from "react";

const drillTypes = ["Disaster Recovery", "Backup Recovery", "Failover"];

function localDateTimeValue(date) {
  const offset = date.getTimezoneOffset() * 60_000;
  return new Date(date.getTime() - offset).toISOString().slice(0, 16);
}

function validate(values) {
  const errors = {};
  if (!values.service) errors.service = "Select an active service.";
  if (!values.name.trim()) errors.name = "Enter a drill name.";
  if (!drillTypes.includes(values.type)) errors.type = "Choose a drill type.";
  if (!values.scheduledAt) {
    errors.scheduledAt = "Choose a scheduled date and time.";
  } else if (Number.isNaN(new Date(values.scheduledAt).getTime())) {
    errors.scheduledAt = "Enter a valid date and time.";
  }
  return errors;
}

export default function DrillForm({
  services,
  servicesLoading,
  servicesError,
  submitting,
  apiError,
  onRetryServices,
  onCancel,
  onSubmit,
}) {
  const [values, setValues] = useState({
    service: "",
    name: "",
    type: drillTypes[0],
    scheduledAt: "",
    description: "",
  });
  const [errors, setErrors] = useState({});

  function updateField(event) {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: undefined }));
  }

  function apiFieldError(field) {
    return apiError?.details
      ?.filter((detail) => detail.field === field)
      .map((detail) => detail.message)
      .join(" ");
  }

  async function submit(event) {
    event.preventDefault();
    if (submitting) return;
    const nextErrors = validate(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) return;

    await onSubmit({
      service: values.service,
      name: values.name.trim(),
      type: values.type,
      scheduledAt: new Date(values.scheduledAt).toISOString(),
      description: values.description.trim(),
    });
  }

  return (
    <div className="service-modal-backdrop" role="presentation">
      <section
        className="service-modal drill-form-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="drill-form-title"
      >
        <div className="service-modal-heading">
          <div>
            <p className="eyebrow">RECOVERY OPERATIONS</p>
            <h2 id="drill-form-title">Schedule a recovery drill</h2>
            <p className="form-description">
              Choose a service and set the exercise schedule.
            </p>
          </div>
          <button
            className="icon-button"
            type="button"
            onClick={onCancel}
            aria-label="Close form"
            disabled={submitting}
          >
            ×
          </button>
        </div>

        {apiError && (
          <div className="form-api-error" role="alert">
            {apiError.message}
          </div>
        )}

        <form className="service-form" onSubmit={submit} noValidate>
          <label>
            Service <span aria-hidden="true">*</span>
            {servicesLoading ? (
              <span className="drill-form-help" role="status">
                Loading active services…
              </span>
            ) : servicesError ? (
              <span className="drill-service-load-error" role="alert">
                {servicesError.message}
                <button type="button" className="text-button" onClick={onRetryServices}>
                  Retry
                </button>
              </span>
            ) : (
              <select
                name="service"
                value={values.service}
                onChange={updateField}
                aria-invalid={Boolean(errors.service || apiFieldError("service"))}
              >
                <option value="">Select a service</option>
                {services.map((service) => (
                  <option value={service._id} key={service._id}>
                    {service.name} · {service.criticality}
                  </option>
                ))}
              </select>
            )}
            {(errors.service || apiFieldError("service")) && (
              <small className="field-error">
                {errors.service || apiFieldError("service")}
              </small>
            )}
            {!servicesLoading && !servicesError && services.length === 0 && (
              <small className="drill-form-help">
                Add an active service before scheduling a drill.
              </small>
            )}
          </label>

          <label>
            Drill name <span aria-hidden="true">*</span>
            <input
              name="name"
              value={values.name}
              onChange={updateField}
              autoFocus
              aria-invalid={Boolean(errors.name || apiFieldError("name"))}
            />
            {(errors.name || apiFieldError("name")) && (
              <small className="field-error">
                {errors.name || apiFieldError("name")}
              </small>
            )}
          </label>

          <div className="drill-form-row">
            <label>
              Drill type <span aria-hidden="true">*</span>
              <select
                name="type"
                value={values.type}
                onChange={updateField}
                aria-invalid={Boolean(errors.type || apiFieldError("type"))}
              >
                {drillTypes.map((type) => (
                  <option key={type}>{type}</option>
                ))}
              </select>
              {(errors.type || apiFieldError("type")) && (
                <small className="field-error">
                  {errors.type || apiFieldError("type")}
                </small>
              )}
            </label>
            <label>
              Scheduled date &amp; time <span aria-hidden="true">*</span>
              <input
                type="datetime-local"
                name="scheduledAt"
                value={values.scheduledAt}
                onChange={updateField}
                min={localDateTimeValue(new Date())}
                aria-invalid={Boolean(
                  errors.scheduledAt || apiFieldError("scheduledAt"),
                )}
              />
              {(errors.scheduledAt || apiFieldError("scheduledAt")) && (
                <small className="field-error">
                  {errors.scheduledAt || apiFieldError("scheduledAt")}
                </small>
              )}
            </label>
          </div>

          <label>
            Description <span className="optional-label">Optional</span>
            <textarea
              name="description"
              rows="3"
              value={values.description}
              onChange={updateField}
              aria-invalid={Boolean(apiFieldError("description"))}
            />
            {apiFieldError("description") && (
              <small className="field-error">
                {apiFieldError("description")}
              </small>
            )}
          </label>

          {apiError?.details?.some(
            (detail) =>
              !["service", "name", "type", "scheduledAt", "description"].includes(
                detail.field,
              ),
          ) && (
            <div className="form-api-error" role="alert">
              {apiError.details
                .filter(
                  (detail) =>
                    !["service", "name", "type", "scheduledAt", "description"].includes(
                      detail.field,
                    ),
                )
                .map((detail) => detail.message)
                .join(" ")}
            </div>
          )}

          <div className="service-form-actions">
            <button
              className="button button-secondary"
              type="button"
              onClick={onCancel}
              disabled={submitting}
            >
              Cancel
            </button>
            <button
              className="button button-primary"
              type="submit"
              disabled={submitting || servicesLoading || services.length === 0}
            >
              {submitting ? "Scheduling…" : "Schedule drill"}
            </button>
          </div>
        </form>
      </section>
    </div>
  );
}
