import type { ButtonHTMLAttributes, ReactNode } from "react";

export type StepId = 1 | 2 | 3;

export function CaptureCard({
  children,
  className = "",
  compact = false,
}: {
  children: ReactNode;
  className?: string;
  compact?: boolean;
}) {
  return (
    <div
      className={`flex w-full flex-col rounded-2xl border border-slate-200/80 bg-white shadow-sm sm:shadow-md ${
        compact ? "p-4 sm:p-5" : "p-6 sm:p-8 lg:p-10"
      } ${className}`}
    >
      {children}
    </div>
  );
}

export function CaptureEyebrow({ children }: { children: ReactNode }) {
  return (
    <span className="mb-3 inline-block rounded-full border border-blue-100/60 bg-blue-50 px-3 py-1 text-xs font-bold uppercase tracking-wider text-primary">
      {children}
    </span>
  );
}

export function CaptureSectionHeader({
  eyebrow,
  title,
  subtitle,
  compact = false,
}: {
  eyebrow: string;
  title: string;
  subtitle: string;
  compact?: boolean;
}) {
  return (
    <div className={compact ? "mb-4" : "mb-6 sm:mb-8"}>
      <CaptureEyebrow>{eyebrow}</CaptureEyebrow>
      <h2
        className={`font-extrabold tracking-tight text-slate-800 ${
          compact ? "text-xl sm:text-2xl" : "text-2xl sm:text-3xl"
        }`}
      >
        {title}
      </h2>
      <p className={`mt-1 text-slate-500 ${compact ? "text-sm" : "mt-2 text-sm sm:text-base"}`}>
        {subtitle}
      </p>
    </div>
  );
}

export function SectionLabel({ children }: { children: ReactNode }) {
  return (
    <p className="mb-1.5 text-xs font-bold uppercase tracking-wider text-slate-400">
      {children}
    </p>
  );
}

type Accent = "primary" | "teal" | "orange";

const ACCENT_LABEL: Record<Accent, string> = {
  primary: "text-primary",
  teal: "text-[#35B894]",
  orange: "text-[#FF9B3D]",
};

export function AccentSectionLabel({
  children,
  accent = "primary",
  className = "",
}: {
  children: ReactNode;
  accent?: Accent;
  className?: string;
}) {
  return (
    <p
      className={`mb-1.5 text-xs font-bold uppercase tracking-wider ${ACCENT_LABEL[accent]} ${className}`}
    >
      {children}
    </p>
  );
}

const STEP_LABELS = ["Input", "Analyze", "View results"] as const;

export function StepStrip({ currentStep, compact = false }: { currentStep: StepId; compact?: boolean }) {
  return (
    <ol className={`flex flex-wrap items-center gap-2 sm:gap-3 ${compact ? "mb-4" : "mb-6 sm:mb-8"}`}>
      {STEP_LABELS.map((label, i) => {
        const stepNum = (i + 1) as StepId;
        const isActive = stepNum === currentStep;
        const isComplete = stepNum < currentStep;

        return (
          <li key={label} className="flex items-center gap-2 sm:gap-3">
            {i > 0 && (
              <span
                className={`hidden h-px w-4 transition-colors duration-300 sm:block sm:w-8 ${
                  isComplete ? "bg-[#35B894]" : "bg-slate-200"
                }`}
                aria-hidden
              />
            )}
            <span
              className={`flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-bold transition-all duration-300 sm:text-sm ${
                isActive
                  ? "bg-primary text-white shadow-sm shadow-blue-500/20 scale-100"
                  : isComplete
                    ? "bg-[#35B894]/10 text-[#35B894] ring-1 ring-[#35B894]/30"
                    : "bg-slate-100 text-slate-400"
              }`}
            >
              <span
                className={`flex h-5 w-5 items-center justify-center rounded-full text-[10px] font-extrabold transition-colors duration-300 ${
                  isActive
                    ? "bg-white/20 text-white"
                    : isComplete
                      ? "bg-[#35B894] text-white"
                      : "bg-slate-200 text-slate-500"
                }`}
              >
                {isComplete ? "✓" : stepNum}
              </span>
              <span className="hidden sm:inline">{label}</span>
              <span className="sm:hidden">{label.split(" ")[0]}</span>
            </span>
          </li>
        );
      })}
    </ol>
  );
}

export function getCaptureStep(
  hasInput: boolean,
  loading: boolean,
  hasResult: boolean
): StepId {
  if (hasResult) return 3;
  if (loading) return 2;
  if (hasInput) return 1;
  return 1;
}

export function AnalyzeButtonRow({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`mt-4 flex flex-col items-stretch gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:justify-center ${className}`}
    >
      {children}
    </div>
  );
}

export function PrimaryButton({
  children,
  className = "",
  loading = false,
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & { loading?: boolean }) {
  return (
    <button
      type="button"
      aria-busy={loading}
      className={`inline-flex w-full max-w-md items-center justify-center gap-2 rounded-full bg-primary px-6 py-2.5 text-sm font-bold text-white shadow-lg shadow-blue-500/20 transition-all hover:bg-blue-600 active:translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto sm:min-w-[260px] ${className}`}
      {...props}
    >
      {loading && (
        <svg
          className="h-4 w-4 animate-spin"
          fill="none"
          viewBox="0 0 24 24"
          aria-hidden
        >
          <circle
            className="opacity-25"
            cx="12"
            cy="12"
            r="10"
            stroke="currentColor"
            strokeWidth="4"
          />
          <path
            className="opacity-75"
            fill="currentColor"
            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
          />
        </svg>
      )}
      {children}
    </button>
  );
}

export function CaptureEmptyHint({
  items,
}: {
  items: { color: Accent; text: string }[];
}) {
  const DOT: Record<Accent, string> = {
    primary: "bg-primary",
    teal: "bg-[#35B894]",
    orange: "bg-[#FF9B3D]",
  };

  return (
    <details className="group mt-4">
      <summary className="flex cursor-pointer list-none items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-400 transition-colors hover:text-slate-600 [&::-webkit-details-marker]:hidden">
        <svg
          className="h-3.5 w-3.5 transition-transform group-open:rotate-90"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          aria-hidden
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
        What you&apos;ll get
      </summary>
      <div className="mt-3 rounded-2xl border border-slate-100 bg-slate-50/80 p-4">
        <ul className="space-y-2">
          {items.map((item) => (
            <li key={item.text} className="flex items-start gap-2.5">
              <span
                className={`mt-1.5 h-2 w-2 shrink-0 rounded-full ${DOT[item.color]}`}
                aria-hidden
              />
              <span className="text-sm leading-relaxed text-slate-600">{item.text}</span>
            </li>
          ))}
        </ul>
      </div>
    </details>
  );
}

export function ResultsDivider({
  children,
  pulse = false,
}: {
  children: ReactNode;
  pulse?: boolean;
}) {
  return (
    <div
      className={`mt-6 border-t border-slate-100 pt-6 sm:mt-8 sm:pt-8 ${
        pulse ? "capture-results-pulse" : ""
      }`}
    >
      <p className="mb-4 text-xs font-bold uppercase tracking-wider text-[#35B894]">
        Results ready
      </p>
      {children}
    </div>
  );
}

export function getIntentStyle(intent: string): {
  accent: Accent;
  badge: string;
  block: Accent;
} {
  const normalized = intent.toLowerCase();
  if (normalized.includes("contact")) {
    return {
      accent: "teal",
      badge: "border-[#35B894]/30 bg-[#35B894]/10 text-[#35B894]",
      block: "teal",
    };
  }
  if (normalized.includes("search")) {
    return {
      accent: "orange",
      badge: "border-[#FF9B3D]/30 bg-[#FF9B3D]/10 text-[#FF9B3D]",
      block: "orange",
    };
  }
  if (normalized === "unknown") {
    return {
      accent: "primary",
      badge: "border-slate-200 bg-slate-100 text-slate-600",
      block: "primary",
    };
  }
  return {
    accent: "primary",
    badge: "border-blue-100/60 bg-blue-50 text-primary",
    block: "primary",
  };
}

export function RawDataAccordion({
  children,
  label = "View raw data",
}: {
  children: ReactNode;
  label?: string;
}) {
  return (
    <details className="group mt-3">
      <summary className="flex cursor-pointer list-none items-center gap-1.5 text-xs text-slate-400 transition-colors hover:text-slate-600 [&::-webkit-details-marker]:hidden">
        <svg
          className="h-3.5 w-3.5 shrink-0 transition-transform group-open:rotate-90"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          aria-hidden
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M9 5l7 7-7 7"
          />
        </svg>
        {label}
      </summary>
      <div className="mt-2">{children}</div>
    </details>
  );
}

export function ResultBlock({
  label,
  accent = "primary",
  children,
}: {
  label: string;
  accent?: Accent;
  children: ReactNode;
}) {
  const BORDER: Record<Accent, string> = {
    primary: "border-l-primary",
    teal: "border-l-[#35B894]",
    orange: "border-l-[#FF9B3D]",
  };

  return (
    <div
      className={`border-l-4 ${BORDER[accent]} rounded-r-xl bg-white py-3 pl-4 pr-3 sm:py-4 sm:pl-5`}
    >
      <p className="mb-1.5 text-xs font-bold uppercase tracking-wider text-slate-400">
        {label}
      </p>
      {children}
    </div>
  );
}
