export default function Card({ title, hook, children }) {
  return (
    <section className="card">
      <header>
        <h2>{title}</h2>
        <code>{hook}</code>
      </header>
      {children}
    </section>
  );
}
