import { useState } from "react";

const criticalities = ["Critical", "High", "Medium", "Low"];
const fields = ["name", "owner", "criticality", "rto", "rpo", "description"];

function initialValues(service) {
  return {
    name: service?.name || "",
    owner: service?.owner || "",
    criticality: service?.criticality || "Medium",
    rto: service?.rto ?? "",
    rpo: service?.rpo ?? "",
    description: service?.description || "",
  };
}

function validate(values) {
  const errors = {};
  if (!values.name.trim()) errors.name = "Enter a service name.";
  if (!values.owner.trim()) errors.owner = "Enter an owner.";
  if (!criticalities.includes(values.criticality)) {
    errors.criticality = "Choose a valid criticality.";
  }
  for (const key of ["rto", "rpo"]) {
    const number = Number(values[key]);
    if (values[key] === "" || !Number.isFinite(number) || number < 0) {
      errors[key] = "Enter a non-negative number.";
    }
  }
  return errors;
}

export default function ServiceForm({
  service,
  saving,
  apiError,
  onCancel,
  onSubmit,
}) {
  const [values, setValues] = useState(() => initialValues(service));
  const [errors, setErrors] = useState({});
  const title = service ? "Edit service" : "Add service";

  function updateField(event) {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: undefined }));
  }

  function getApiErrors(field) {
    return apiError?.details
      ?.filter((detail) => detail.field === field)
      .map((detail) => detail.message)
      .join(" ");
  }

  async function submit(event) {
    event.preventDefault();
    if (saving) return;
    const validationErrors = validate(values);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    const payload = {
      name: values.name.trim(),
      owner: values.owner.trim(),
      criticality: values.criticality,
      rto: Number(values.rto),
      rpo: Number(values.rpo),
      description: values.description.trim(),
    };
    await onSubmit(payload);
  }

  return (
    <div className="service-modal-backdrop" role="presentation">
      <section
        className="service-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="service-form-title"
      >
        <div className="service-modal-heading">
          <div>
            <p className="eyebrow">SERVICE REGISTRY</p>
            <h2 id="service-form-title">{title}</h2>
            <p className="form-description">
              Define service ownership and recovery objectives.
            </p>
          </div>
          <button
            className="icon-button"
            type="button"
            onClick={onCancel}
            aria-label="Close form"
            disabled={saving}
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
            Service name <span aria-hidden="true">*</span>
            <input
              name="name"
              value={values.name}
              onChange={updateField}
              autoFocus
              aria-invalid={Boolean(errors.name || getApiErrors("name"))}
              aria-describedby={errors.name ? "service-name-error" : undefined}
            />
            {(errors.name || getApiErrors("name")) && (
              <small className="field-error" id="service-name-error">
                {errors.name || getApiErrors("name")}
              </small>
            )}
          </label>

          <label>
            Owner <span aria-hidden="true">*</span>
            <input
              name="owner"
              value={values.owner}
              onChange={updateField}
              aria-invalid={Boolean(errors.owner || getApiErrors("owner"))}
            />
            {(errors.owner || getApiErrors("owner")) && (
              <small className="field-error">
                {errors.owner || getApiErrors("owner")}
              </small>
            )}
          </label>

          <div className="service-form-row">
            <label>
              Criticality <span aria-hidden="true">*</span>
              <select
                name="criticality"
                value={values.criticality}
                onChange={updateField}
                aria-invalid={Boolean(errors.criticality || getApiErrors("criticality"))}
              >
                {criticalities.map((criticality) => (
                  <option key={criticality}>{criticality}</option>
                ))}
              </select>
              {(errors.criticality || getApiErrors("criticality")) && (
                <small className="field-error">
                  {errors.criticality || getApiErrors("criticality")}
                </small>
              )}
            </label>
            <label>
              RTO (minutes) <span aria-hidden="true">*</span>
              <input
                name="rto"
                type="number"
                min="0"
                step="any"
                value={values.rto}
                onChange={updateField}
                aria-invalid={Boolean(errors.rto || getApiErrors("rto"))}
              />
              {(errors.rto || getApiErrors("rto")) && (
                <small className="field-error">
                  {errors.rto || getApiErrors("rto")}
                </small>
              )}
            </label>
          </div>

          <label>
            RPO (minutes) <span aria-hidden="true">*</span>
            <input
              name="rpo"
              type="number"
              min="0"
              step="any"
              value={values.rpo}
              onChange={updateField}
              aria-invalid={Boolean(errors.rpo || getApiErrors("rpo"))}
            />
            {(errors.rpo || getApiErrors("rpo")) && (
              <small className="field-error">
                {errors.rpo || getApiErrors("rpo")}
              </small>
            )}
          </label>

          <label>
            Description <span className="optional-label">Optional</span>
            <textarea
              name="description"
              rows="3"
              value={values.description}
              onChange={updateField}
              aria-invalid={Boolean(getApiErrors("description"))}
            />
            {getApiErrors("description") && (
              <small className="field-error">
                {getApiErrors("description")}
              </small>
            )}
          </label>

          {apiError?.details?.some(
            (detail) => !fields.includes(detail.field),
          ) && (
            <div className="form-api-error" role="alert">
              {apiError.details
                .filter((detail) => !fields.includes(detail.field))
                .map((detail) => detail.message)
                .join(" ")}
            </div>
          )}

          <div className="service-form-actions">
            <button
              className="button button-secondary"
              type="button"
              onClick={onCancel}
              disabled={saving}
            >
              Cancel
            </button>
            <button className="button button-primary" type="submit" disabled={saving}>
              {saving ? "Saving…" : service ? "Save changes" : "Create service"}
            </button>
          </div>
        </form>
      </section>
    </div>
  );
}
