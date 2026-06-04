interface Edge {
  from: string;
  to: string;
  type: string;
}

export function GraphPreview({ edges }: { edges: Edge[] }) {
  if (edges.length === 0) return null;
  return (
    <div className="rounded-lg border border-gray-100 bg-gray-50 p-3">
      <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-gray-400">
        Graph Preview
      </p>
      <ul className="space-y-1">
        {edges.map((e, i) => (
          <li key={i} className="text-xs text-gray-600">
            <span className="font-medium text-gray-800">{e.from}</span>
            <span className="mx-1 text-gray-400">→ {e.type} →</span>
            <span className="font-medium text-gray-800">{e.to}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
