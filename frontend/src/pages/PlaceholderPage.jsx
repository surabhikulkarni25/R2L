export default function PlaceholderPage({ title, description }) {
  return (
    <section className="page-heading">
      <div>
        <p className="eyebrow">WORKSPACE</p>
        <h1>{title}</h1>
        <p className="page-description">{description}</p>
      </div>
      <span className="coming-soon">COMING SOON</span>
    </section>
  );
}
