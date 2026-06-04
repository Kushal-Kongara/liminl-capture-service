"use client";

import type { ProfileAnalysisResponse } from "@/types/capture";
import { AccentSectionLabel, PrimaryButton } from "@/components/ui/CapturePrimitives";

export type QuestionState = {
  draft: string;
  savedAnswer: string | null;
  skipped: boolean;
};

interface FollowUpQuestionsProps {
  questions: string[];
  questionStates: QuestionState[];
  updateQuestion: (i: number, patch: Partial<QuestionState>) => void;
  profile: ProfileAnalysisResponse["profile"];
}

function defaultQuestionState(): QuestionState {
  return { draft: "", savedAnswer: null, skipped: false };
}

export function FollowUpQuestions({
  questions,
  questionStates,
  updateQuestion,
  profile,
}: FollowUpQuestionsProps) {
  if (questions.length === 0) return null;

  const states = questions.map((_, i) => questionStates[i] ?? defaultQuestionState());

  const allResolved = states.every((s) => s.savedAnswer !== null || s.skipped);

  return (
    <div className="space-y-3">
      <div>
        <AccentSectionLabel accent="primary">Follow-up questions</AccentSectionLabel>
        <p className="mb-1 text-sm font-extrabold tracking-tight text-slate-800 sm:text-base">
          Personalized for this profile
        </p>
        <p className="mb-4 text-xs text-slate-500 sm:text-sm">
          Based on the visible LinkedIn profile context, Liminl could ask these during
          onboarding.
        </p>

        {(!profile.current_company || profile.past_roles.length === 0) && (
          <p className="mb-3 rounded-xl bg-amber-50 px-3 py-2 text-xs text-amber-800 ring-1 ring-amber-100">
            Some profile details were not visible in the screenshot, so these follow-ups
            help complete onboarding context.
          </p>
        )}

        <ul className="space-y-2">
          {questions.map((q, i) => {
            const qs = states[i];
            if (!qs) return null;

            if (qs.skipped) {
              return (
                <li
                  key={i}
                  className="rounded-2xl border border-slate-100 bg-slate-50/80 p-3"
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-xs text-slate-400 line-through">{q}</span>
                    <span className="shrink-0 rounded-full bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-400">
                      Skipped
                    </span>
                  </div>
                </li>
              );
            }

            if (qs.savedAnswer !== null) {
              return (
                <li
                  key={i}
                  className="space-y-1.5 rounded-2xl border border-green-100 bg-green-50/80 p-3 ring-1 ring-green-100/60"
                >
                  <p className="text-xs text-slate-500">{q}</p>
                  <p className="text-sm text-slate-800">{qs.savedAnswer}</p>
                  <span className="inline-block rounded-full bg-green-100 px-2 py-0.5 text-xs font-medium text-green-700">
                    Saved
                  </span>
                </li>
              );
            }

            return (
              <li
                key={i}
                className="space-y-2 rounded-2xl border border-blue-100/80 bg-blue-50/50 p-3 ring-1 ring-blue-100/40"
              >
                <p className="text-sm font-medium text-slate-800">{q}</p>
                <textarea
                  className="w-full resize-none rounded-xl border border-slate-200 bg-white p-2.5 text-sm text-slate-800 placeholder-slate-400 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                  rows={2}
                  placeholder="Type your answer (optional)"
                  value={qs.draft}
                  onChange={(e) => updateQuestion(i, { draft: e.target.value })}
                />
                <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
                  <button
                    type="button"
                    onClick={() => updateQuestion(i, { skipped: true })}
                    className="rounded-full px-3 py-2.5 text-xs font-medium text-slate-400 transition-colors hover:bg-white hover:text-slate-600 sm:py-1.5"
                  >
                    Skip
                  </button>
                  <PrimaryButton
                    className="w-full px-4 py-2.5 text-xs sm:!w-auto sm:py-1.5"
                    onClick={() =>
                      updateQuestion(i, {
                        savedAnswer: qs.draft.trim() || null,
                        skipped: qs.draft.trim() === "",
                      })
                    }
                  >
                    Save answer
                  </PrimaryButton>
                </div>
              </li>
            );
          })}
        </ul>
      </div>

      <div
        className={`rounded-2xl p-3 text-sm ${
          allResolved
            ? "bg-green-50 text-green-800 ring-1 ring-green-100"
            : "bg-blue-50/50 text-slate-600 ring-1 ring-blue-100/40"
        }`}
      >
        <p className="font-semibold">
          {allResolved
            ? "Profile context complete for this session"
            : "Onboarding context in progress"}
        </p>
        <p className="mt-0.5 text-xs opacity-75">
          Answers are kept only in this browser session for the trial and are not stored.
        </p>
      </div>
    </div>
  );
}
