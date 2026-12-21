function criticalityClass(criticality) {
  return String(criticality || "medium").toLowerCase();
}

export default function ServiceTable({
  services,
  busy,
  onEdit,
  onArchive,
  onReadiness,
}) {
  return (
    <div className="service-table-wrap">
      <table className="service-table">
        <thead>
          <tr>
            <th>Service</th>
            <th>Owner</th>
            <th>Criticality</th>
            <th>RTO</th>
            <th>RPO</th>
            <th>
              <span className="visually-hidden">Actions</span>
            </th>
          </tr>
        </thead>
        <tbody>
          {services.map((service) => (
            <tr key={service._id}>
              <td data-label="Service">
                <button
                  type="button"
                  className="service-name-link"
                  onClick={() => onReadiness(service)}
                >
                  {service.name}
                </button>
                {service.description && (
                  <span className="service-description">
                    {service.description}
                  </span>
                )}
              </td>
              <td data-label="Owner">{service.owner}</td>
              <td data-label="Criticality">
                <span
                  className={`criticality-badge ${criticalityClass(service.criticality)}`}
                >
                  <span className="criticality-dot" />
                  {service.criticality}
                </span>
              </td>
              <td data-label="RTO">
                <strong className="objective-value">
                  {Number(service.rto).toLocaleString()}
                </strong>
                <span className="objective-unit">min</span>
              </td>
              <td data-label="RPO">
                <strong className="objective-value">
                  {Number(service.rpo).toLocaleString()}
                </strong>
                <span className="objective-unit">min</span>
              </td>
              <td data-label="Actions">
                <div className="service-actions">
                  <button
                    className="text-button"
                    type="button"
                    onClick={() => onReadiness(service)}
                    disabled={busy}
                  >
                    Readiness
                  </button>
                  <button
                    className="text-button"
                    type="button"
                    onClick={() => onEdit(service)}
                    disabled={busy}
                  >
                    Edit
                  </button>
                  <button
                    className="text-button archive-button"
                    type="button"
                    onClick={() => onArchive(service)}
                    disabled={busy}
                    aria-label={`Archive ${service.name}`}
                  >
                    Archive
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
