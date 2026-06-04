import type { ProfileAnalysisResponse } from "@/types/capture";

export function ProfileResult({ result }: { result: ProfileAnalysisResponse }) {
  return (
    <>
      <div
        className={`flex items-start gap-2 rounded-lg p-3 text-sm ${
          result.success ? "bg-green-50 text-green-700" : "bg-red-50 text-red-600"
        }`}
      >
        <span className="mt-0.5 font-bold">{result.success ? "✓" : "✗"}</span>
        <span>{result.explanation}</span>
      </div>

      {result.success && result.is_linkedin_profile && (
        <div className="rounded-lg border border-slate-100 bg-slate-50 p-4 space-y-3">
          <div>
            {result.profile.name && (
              <p className="text-base font-semibold text-slate-900">
                {result.profile.name}
              </p>
            )}
            {result.profile.headline && (
              <p className="text-sm text-slate-600">{result.profile.headline}</p>
            )}
            {(result.profile.current_role || result.profile.current_company) && (
              <p className="text-sm text-slate-500">
                {[result.profile.current_role, result.profile.current_company]
                  .filter(Boolean)
                  .join(" at ")}
              </p>
            )}
            {result.profile.location && (
              <p className="mt-0.5 text-xs text-slate-400">{result.profile.location}</p>
            )}
          </div>

          {result.profile.skills.length > 0 && (
            <div>
              <p className="mb-1.5 text-xs font-semibold uppercase tracking-wide text-slate-400">
                Skills
              </p>
              <div className="flex flex-wrap gap-1.5">
                {result.profile.skills.map((s) => (
                  <span
                    key={s}
                    className="rounded-full bg-blue-50 px-2.5 py-0.5 text-xs text-[#106bf0]"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>
          )}

          {result.profile.past_roles.length > 0 && (
            <div>
              <p className="mb-1.5 text-xs font-semibold uppercase tracking-wide text-slate-400">
                Experience
              </p>
              <ul className="space-y-1.5">
                {result.profile.past_roles.map((r, i) => (
                  <li key={i} className="text-sm text-slate-600">
                    {r.title && (
                      <span className="font-medium text-slate-800">{r.title}</span>
                    )}
                    {r.company && (
                      <span className="text-slate-500"> at {r.company}</span>
                    )}
                    {r.duration && (
                      <span className="text-xs text-slate-400"> · {r.duration}</span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {result.profile.education.length > 0 && (
            <div>
              <p className="mb-1.5 text-xs font-semibold uppercase tracking-wide text-slate-400">
                Education
              </p>
              <ul className="space-y-1.5">
                {result.profile.education.map((ed, i) => (
                  <li key={i} className="text-sm text-slate-600">
                    {ed.school && (
                      <span className="font-medium text-slate-800">{ed.school}</span>
                    )}
                    {ed.degree && (
                      <span className="text-slate-500"> · {ed.degree}</span>
                    )}
                    {ed.field && (
                      <span className="text-slate-500"> in {ed.field}</span>
                    )}
                    {ed.dates && (
                      <span className="text-xs text-slate-400"> · {ed.dates}</span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}
    </>
  );
}
