import { useEffect, useState } from "react";

function validate(values) {
  const errors = {};
  if (!values.drill) errors.drill = "Select a completed drill.";
  if (values.actualRTO === "") {
    errors.actualRTO = "Enter the actual RTO.";
  } else if (!Number.isFinite(Number(values.actualRTO)) || Number(values.actualRTO) < 0) {
    errors.actualRTO = "Actual RTO must be a non-negative number.";
  }
  if (values.actualRPO === "") {
    errors.actualRPO = "Enter the actual RPO.";
  } else if (!Number.isFinite(Number(values.actualRPO)) || Number(values.actualRPO) < 0) {
    errors.actualRPO = "Actual RPO must be a non-negative number.";
  }
  return errors;
}

function apiFieldError(error, field) {
  return error?.details
    ?.filter((detail) => detail.field === field)
    .map((detail) => detail.message)
    .join(" ");
}

export default function ResultForm({
  eligibleDrills,
  selectedDrillId,
  drillsLoading,
  drillsError,
  submitting,
  apiError,
  onRetryDrills,
  onCancel,
  onSubmit,
}) {
  const [values, setValues] = useState({
    drill: "",
    actualRTO: "",
    actualRPO: "",
    notes: "",
  });
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (
      selectedDrillId &&
      eligibleDrills.some((drill) => drill._id === selectedDrillId)
    ) {
      setValues((current) => ({ ...current, drill: selectedDrillId }));
    }
  }, [eligibleDrills, selectedDrillId]);

  function updateField(event) {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: undefined }));
  }

  async function submit(event) {
    event.preventDefault();
    if (submitting) return;
    const nextErrors = validate(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) return;

    await onSubmit({
      drill: values.drill,
      actualRTO: Number(values.actualRTO),
      actualRPO: Number(values.actualRPO),
      ...(values.notes.trim() ? { notes: values.notes.trim() } : {}),
    });
  }

  return (
    <div className="service-modal-backdrop" role="presentation">
      <section
        className="service-modal result-form-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="result-form-title"
      >
        <div className="service-modal-heading">
          <div>
            <p className="eyebrow">RECOVERY OUTCOME</p>
            <h2 id="result-form-title">Record a recovery result</h2>
            <p className="form-description">
              Select a completed drill and enter the measured outcomes.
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
            Completed drill <span aria-hidden="true">*</span>
            {drillsLoading ? (
              <span className="result-form-help" role="status">
                Loading eligible drills…
              </span>
            ) : drillsError ? (
              <span className="drill-service-load-error" role="alert">
                {drillsError.message}
                <button type="button" className="text-button" onClick={onRetryDrills}>
                  Retry
                </button>
              </span>
            ) : (
              <select
                name="drill"
                value={values.drill}
                onChange={updateField}
                aria-invalid={Boolean(errors.drill || apiFieldError(apiError, "drill"))}
              >
                <option value="">Select a completed drill</option>
                {eligibleDrills.map((drill) => (
                  <option value={drill._id} key={drill._id}>
                    {drill.name}
                    {drill.service?.name ? ` · ${drill.service.name}` : ""}
                  </option>
                ))}
              </select>
            )}
            {(errors.drill || apiFieldError(apiError, "drill")) && (
              <small className="field-error">
                {errors.drill || apiFieldError(apiError, "drill")}
              </small>
            )}
            {!drillsLoading && !drillsError && eligibleDrills.length === 0 && (
              <small className="result-form-help">
                No completed drills are available for result recording.
              </small>
            )}
          </label>

          <div className="drill-form-row">
            <label>
              Actual RTO (minutes) <span aria-hidden="true">*</span>
              <input
                type="number"
                min="0"
                step="any"
                name="actualRTO"
                value={values.actualRTO}
                onChange={updateField}
                aria-invalid={Boolean(
                  errors.actualRTO || apiFieldError(apiError, "actualRTO"),
                )}
              />
              {(errors.actualRTO || apiFieldError(apiError, "actualRTO")) && (
                <small className="field-error">
                  {errors.actualRTO || apiFieldError(apiError, "actualRTO")}
                </small>
              )}
            </label>
            <label>
              Actual RPO (minutes) <span aria-hidden="true">*</span>
              <input
                type="number"
                min="0"
                step="any"
                name="actualRPO"
                value={values.actualRPO}
                onChange={updateField}
                aria-invalid={Boolean(
                  errors.actualRPO || apiFieldError(apiError, "actualRPO"),
                )}
              />
              {(errors.actualRPO || apiFieldError(apiError, "actualRPO")) && (
                <small className="field-error">
                  {errors.actualRPO || apiFieldError(apiError, "actualRPO")}
                </small>
              )}
            </label>
          </div>

          <label>
            Notes <span className="optional-label">Optional</span>
            <textarea
              name="notes"
              rows="3"
              value={values.notes}
              onChange={updateField}
            />
          </label>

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
              disabled={
                submitting ||
                drillsLoading ||
                eligibleDrills.length === 0
              }
            >
              {submitting ? "Recording…" : "Record result"}
            </button>
          </div>
        </form>
      </section>
    </div>
  );
}
