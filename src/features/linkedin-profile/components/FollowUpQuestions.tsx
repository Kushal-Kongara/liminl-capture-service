"use client";

import type { ProfileAnalysisResponse } from "@/types/capture";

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

export function FollowUpQuestions({
  questions,
  questionStates,
  updateQuestion,
  profile,
}: FollowUpQuestionsProps) {
  if (questions.length === 0 || questionStates.length !== questions.length) return null;

  const allResolved = questionStates.every(
    (s) => s.savedAnswer !== null || s.skipped
  );

  return (
    <div className="space-y-3">
      <div>
        <p className="mb-0.5 text-sm font-semibold text-gray-800">
          Personalized follow-up questions
        </p>
        <p className="mb-3 text-xs text-gray-500">
          Based on the visible LinkedIn profile context, Liminl could ask these during
          onboarding.
        </p>

        {(!profile.current_company || profile.past_roles.length === 0) && (
          <p className="mb-3 rounded-lg bg-yellow-50 px-3 py-2 text-xs text-yellow-700">
            Some profile details were not visible in the screenshot, so these follow-ups
            help complete onboarding context.
          </p>
        )}

        <ul className="space-y-2">
          {questions.map((q, i) => {
            const qs = questionStates[i];
            if (!qs) return null;

            if (qs.skipped) {
              return (
                <li
                  key={i}
                  className="rounded-xl border border-gray-100 bg-gray-50 p-3"
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-xs text-gray-400 line-through">{q}</span>
                    <span className="shrink-0 rounded-full bg-gray-100 px-2 py-0.5 text-xs text-gray-400">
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
                  className="rounded-xl border border-green-100 bg-green-50 p-3 space-y-1.5"
                >
                  <p className="text-xs text-gray-500">{q}</p>
                  <p className="text-sm text-gray-800">{qs.savedAnswer}</p>
                  <span className="inline-block rounded-full bg-green-100 px-2 py-0.5 text-xs text-green-700">
                    Saved ✓
                  </span>
                </li>
              );
            }

            return (
              <li
                key={i}
                className="rounded-xl border border-blue-100 bg-blue-50 p-3 space-y-2"
              >
                <p className="text-sm text-blue-800">{q}</p>
                <textarea
                  className="w-full resize-none rounded-lg border border-blue-100 bg-white p-2 text-sm text-gray-800 placeholder-gray-400 focus:border-blue-300 focus:outline-none focus:ring-1 focus:ring-blue-300"
                  rows={2}
                  placeholder="Type your answer (optional)"
                  value={qs.draft}
                  onChange={(e) => updateQuestion(i, { draft: e.target.value })}
                />
                <div className="flex justify-end gap-2">
                  <button
                    onClick={() => updateQuestion(i, { skipped: true })}
                    className="rounded-lg px-3 py-1.5 text-xs text-gray-400 transition-colors hover:bg-white hover:text-gray-600"
                  >
                    Skip
                  </button>
                  <button
                    onClick={() =>
                      updateQuestion(i, {
                        savedAnswer: qs.draft.trim() || null,
                        skipped: qs.draft.trim() === "",
                      })
                    }
                    className="rounded-lg bg-blue-600 px-3 py-1.5 text-xs font-medium text-white transition-colors hover:bg-blue-700"
                  >
                    Save answer
                  </button>
                </div>
              </li>
            );
          })}
        </ul>
      </div>

      <div
        className={`rounded-lg p-3 text-sm ${
          allResolved ? "bg-green-50 text-green-700" : "bg-gray-50 text-gray-500"
        }`}
      >
        <p className="font-medium">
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
