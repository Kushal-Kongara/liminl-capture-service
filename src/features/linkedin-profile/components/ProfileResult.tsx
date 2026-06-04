import type { ReactNode } from "react";
import { AccentSectionLabel } from "@/components/ui/CapturePrimitives";
import { FieldIcon } from "@/components/ui/FieldIcon";
import type { ProfileAnalysisResponse } from "@/types/capture";

function ProfileFieldRow({
  field,
  iconClass,
  children,
}: {
  field: string;
  iconClass?: string;
  children: ReactNode;
}) {
  return (
    <div className="flex items-start gap-2">
      <FieldIcon field={field} className={iconClass ?? "mt-0.5 text-slate-400"} />
      <div className="min-w-0 flex-1">{children}</div>
    </div>
  );
}

function SectionLabelWithIcon({
  field,
  accent,
  children,
}: {
  field: string;
  accent: "primary" | "teal" | "orange";
  children: ReactNode;
}) {
  const ICON_TONE = {
    primary: "text-primary",
    teal: "text-[#35B894]",
    orange: "text-[#FF9B3D]",
  };
  return (
    <div className="mb-2 flex items-center gap-2">
      <FieldIcon field={field} className={ICON_TONE[accent]} />
      <AccentSectionLabel accent={accent} className="mb-0">
        {children}
      </AccentSectionLabel>
    </div>
  );
}

function getInitials(name: string): string {
  return name
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}

function TimelineItem({ children }: { children: ReactNode }) {
  return (
    <li className="relative flex gap-3 pb-4 last:pb-0">
      <span
        className="relative z-10 mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full bg-primary ring-4 ring-primary/10"
        aria-hidden
      />
      <div className="min-w-0 flex-1 border-l border-slate-100 pl-4 -ml-[13px] pt-0">
        {children}
      </div>
    </li>
  );
}

export function ProfileResult({ result }: { result: ProfileAnalysisResponse }) {
  return (
    <>
      <div
        className={`flex items-start gap-3 rounded-2xl p-4 text-sm sm:p-5 ${
          result.success
            ? "bg-green-50 text-green-800 ring-1 ring-green-100"
            : "bg-red-50 text-red-700 ring-1 ring-red-100"
        }`}
      >
        <span
          className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
            result.success ? "bg-green-100 text-green-700" : "bg-red-100 text-red-600"
          }`}
        >
          {result.success ? "✓" : "!"}
        </span>
        <span className="leading-relaxed sm:text-base">{result.explanation}</span>
      </div>

      {result.success && result.is_linkedin_profile && (
        <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm">
          <div className="border-b border-slate-100 bg-primary/5 px-4 py-4 sm:px-6 sm:py-5">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
              {result.profile.avatar_url ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={result.profile.avatar_url}
                  alt=""
                  className="h-14 w-14 shrink-0 rounded-full object-cover object-center shadow-md ring-2 ring-white sm:h-16 sm:w-16"
                />
              ) : (
                <div
                  className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-primary text-base font-bold text-white shadow-md sm:h-16 sm:w-16"
                  aria-hidden
                >
                  {result.profile.name ? getInitials(result.profile.name) : "?"}
                </div>
              )}
              <div className="min-w-0 flex-1 space-y-2">
                {result.profile.name && (
                  <ProfileFieldRow field="name" iconClass="mt-1 text-primary">
                    <p className="text-lg font-extrabold tracking-tight text-slate-900 sm:text-xl">
                      {result.profile.name}
                    </p>
                  </ProfileFieldRow>
                )}
                {result.profile.headline && (
                  <ProfileFieldRow field="headline">
                    <p className="text-sm text-slate-600 sm:text-base">
                      {result.profile.headline}
                    </p>
                  </ProfileFieldRow>
                )}
                {result.profile.current_role && (
                  <ProfileFieldRow field="role">
                    <p className="text-sm text-slate-500">{result.profile.current_role}</p>
                  </ProfileFieldRow>
                )}
                {result.profile.current_company && (
                  <ProfileFieldRow field="company">
                    <p className="text-sm text-slate-500">{result.profile.current_company}</p>
                  </ProfileFieldRow>
                )}
                {result.profile.location && (
                  <ProfileFieldRow field="location">
                    <p className="text-xs text-slate-400">{result.profile.location}</p>
                  </ProfileFieldRow>
                )}
              </div>
            </div>
          </div>

          <div className="space-y-5 px-4 py-5 sm:px-6 sm:py-6">
            {result.profile.skills.length > 0 && (
              <div>
                <SectionLabelWithIcon field="skills" accent="primary">
                  Skills
                </SectionLabelWithIcon>
                <div className="flex flex-wrap gap-2">
                  {result.profile.skills.map((s) => (
                    <span
                      key={s}
                      className="rounded-full border border-blue-100/60 bg-blue-50 px-2.5 py-0.5 text-xs font-medium text-primary sm:text-sm"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {result.profile.past_roles.length > 0 && (
              <div>
                <SectionLabelWithIcon field="experience" accent="teal">
                  Experience
                </SectionLabelWithIcon>
                <ul className="mt-1">
                  {result.profile.past_roles.map((r, i) => (
                    <TimelineItem key={i}>
                      <p className="text-sm text-slate-600 sm:text-base">
                        {r.title && (
                          <span className="font-semibold text-slate-800">{r.title}</span>
                        )}
                        {r.company && (
                          <span className="text-slate-500"> at {r.company}</span>
                        )}
                        {r.duration && (
                          <span className="block text-xs text-slate-400 sm:inline sm:before:content-['·_']">
                            {r.duration}
                          </span>
                        )}
                      </p>
                    </TimelineItem>
                  ))}
                </ul>
              </div>
            )}

            {result.profile.education.length > 0 && (
              <div>
                <SectionLabelWithIcon field="education" accent="orange">
                  Education
                </SectionLabelWithIcon>
                <ul className="mt-1">
                  {result.profile.education.map((ed, i) => (
                    <TimelineItem key={i}>
                      <p className="text-sm text-slate-600 sm:text-base">
                        {ed.school && (
                          <span className="font-semibold text-slate-800">{ed.school}</span>
                        )}
                        {ed.degree && (
                          <span className="text-slate-500"> · {ed.degree}</span>
                        )}
                        {ed.field && (
                          <span className="text-slate-500"> in {ed.field}</span>
                        )}
                        {ed.dates && (
                          <span className="block text-xs text-slate-400 sm:inline sm:before:content-['·_']">
                            {ed.dates}
                          </span>
                        )}
                      </p>
                    </TimelineItem>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
