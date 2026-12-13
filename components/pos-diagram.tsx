const layers = [
  { name: "Cashier interface", detail: "React + TypeScript" },
  { name: "Branch-aware API", detail: "Go + Fiber" },
  { name: "Sales and inventory", detail: "PostgreSQL" },
];

export function PosDiagram() {
  return (
    <figure className="diagram">
      <figcaption className="diagram-header">
        <span className="diagram-mark" aria-hidden="true" />
        <span>Sentosa POS</span>
        <span className="diagram-caption">Request path</span>
      </figcaption>
      <ol className="diagram-layers">
        {layers.map(({ name, detail }) => (
          <li key={name}>
            <span>{name}</span>
            <span>{detail}</span>
          </li>
        ))}
      </ol>
    </figure>
  );
}
