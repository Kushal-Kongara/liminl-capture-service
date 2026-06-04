import { getIntentStyle } from "@/components/ui/CapturePrimitives";
import { FieldIcon } from "@/components/ui/FieldIcon";
import type { MessageActionResponse } from "@/types/capture";

function formatIntentTitle(intent: string): string {
  return intent
    .split("_")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");
}

function IntentVerifiedBadge({ success }: { success: boolean }) {
  if (!success) {
    return (
      <span
        className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-red-500 text-white"
        aria-label="Action failed"
      >
        <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden>
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
        </svg>
      </span>
    );
  }

  return (
    <span
      className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald-500 text-white"
      aria-label="Action succeeded"
    >
      <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden>
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
      </svg>
    </span>
  );
}

function ConfidencePill({ value }: { value: number }) {
  const pct = Math.round(value * 100);
  return (
    <span className="shrink-0 rounded-full bg-slate-100 px-4 py-2 text-sm font-semibold text-slate-600">
      {pct}% confidence
    </span>
  );
}

export function MessageResult({ result }: { result: MessageActionResponse }) {
  const params = Object.entries(result.params);
  const hasFooter = params.length > 0 || result.confidence > 0;

  return (
    <article className="rounded-[24px] bg-white p-4 shadow-[0_10px_40px_-12px_rgba(15,23,42,0.12)] sm:p-6 lg:p-7">
      <header className="space-y-3">
        <div className="flex flex-wrap items-center gap-2.5">
          <h3 className="text-xl font-bold tracking-tight text-slate-900 sm:text-[22px]">
            {formatIntentTitle(result.intent)}
          </h3>
          <IntentVerifiedBadge success={result.success} />
        </div>
        <p className="max-w-prose text-[15px] leading-[1.65] text-slate-500">
          {result.explanation}
        </p>
      </header>

      {hasFooter && (
        <footer className="mt-6 flex flex-col gap-4 sm:mt-8 sm:flex-row sm:items-center sm:justify-between">
          {params.length > 0 ? (
            <dl className="flex min-w-0 flex-wrap items-center gap-x-5 gap-y-3 sm:gap-x-7">
              {params.map(([key, value]) => (
                <div key={key} className="flex min-w-0 max-w-full items-center gap-2.5">
                  <FieldIcon field={key} className="shrink-0 text-slate-400" />
                  <dd className="min-w-0 truncate text-base font-bold text-slate-900">
                    {String(value)}
                  </dd>
                </div>
              ))}
            </dl>
          ) : (
            <span />
          )}
          <ConfidencePill value={result.confidence} />
        </footer>
      )}

      {!result.success && result.error && (
        <p className="mt-6 rounded-2xl bg-red-50 px-4 py-3 text-sm leading-relaxed text-red-600">
          {result.error}
        </p>
      )}
    </article>
  );
}
