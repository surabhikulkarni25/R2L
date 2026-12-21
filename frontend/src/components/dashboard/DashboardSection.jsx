export default function DashboardSection({
  title,
  description,
  loading,
  error,
  empty,
  children,
  className = "",
}) {
  return (
    <section className={`panel dashboard-panel ${className}`}>
      <div className="dashboard-panel-heading">
        <div>
          <h2>{title}</h2>
          {description && <p>{description}</p>}
        </div>
      </div>
      {loading ? (
        <div className="dashboard-state" role="status">
          <span className="loading-indicator" />
          Loading {title.toLowerCase()}…
        </div>
      ) : error ? (
        <div className="dashboard-state dashboard-error" role="alert">
          {error.message || `Unable to load ${title.toLowerCase()}.`}
        </div>
      ) : empty ? (
        <div className="dashboard-state">{empty}</div>
      ) : (
        children
      )}
    </section>
  );
}
