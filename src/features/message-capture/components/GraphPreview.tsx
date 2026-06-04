interface Edge {
  from: string;
  to: string;
  type: string;
}

export function GraphPreview({ edges }: { edges: Edge[] }) {
  if (edges.length === 0) return null;
  return (
    <div className="rounded-lg border border-slate-100 bg-slate-50 p-3">
      <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-400">
        Graph Preview
      </p>
      <ul className="space-y-1">
        {edges.map((e, i) => (
          <li key={i} className="text-xs text-slate-600">
            <span className="font-medium text-slate-800">{e.from}</span>
            <span className="mx-1 text-slate-400">→ {e.type} →</span>
            <span className="font-medium text-slate-800">{e.to}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
