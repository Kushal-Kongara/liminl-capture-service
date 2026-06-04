import { ConfidenceBadge } from "@/components/ui/Badge";
import type { MessageActionResponse } from "@/types/capture";

export function MessageResult({ result }: { result: MessageActionResponse }) {
  return (
    <div className="rounded-lg border border-slate-100 bg-slate-50 p-4 space-y-2">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="rounded-full bg-blue-50 px-2.5 py-0.5 text-xs font-semibold uppercase tracking-wide text-[#106bf0]">
          {result.intent}
        </span>
        <div className="flex items-center gap-2">
          <ConfidenceBadge value={result.confidence} />
          <span
            className={`rounded-full px-2 py-0.5 text-xs font-medium ${
              result.success
                ? "bg-green-100 text-green-700"
                : "bg-red-100 text-red-700"
            }`}
          >
            {result.success ? "success" : "failed"}
          </span>
        </div>
      </div>

      <p className="text-sm text-gray-700">{result.explanation}</p>

      {Object.keys(result.params).length > 0 && (
        <div className="flex flex-wrap gap-1.5">
          {Object.entries(result.params).map(([k, v]) => (
            <span
              key={k}
              className="rounded border border-slate-200 bg-white px-2 py-0.5 text-xs text-slate-600"
            >
              <span className="font-medium text-slate-800">{k}:</span> {String(v)}
            </span>
          ))}
        </div>
      )}

      {!result.success && result.error && (
        <p className="text-xs text-red-500">{result.error}</p>
      )}
    </div>
  );
}
