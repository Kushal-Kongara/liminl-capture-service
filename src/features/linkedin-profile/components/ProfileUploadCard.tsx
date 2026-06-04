"use client";

import { useState, useRef, useEffect } from "react";
import type { ProfileAnalysisResponse } from "@/types/capture";
import { ConfidenceBadge } from "@/components/ui/Badge";
import { JsonBlock } from "@/components/ui/JsonBlock";
import { ProfileResult } from "./ProfileResult";
import { FollowUpQuestions, type QuestionState } from "./FollowUpQuestions";
import { EnrichedContextPreview } from "./EnrichedContextPreview";

export function ProfileUploadCard() {
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<ProfileAnalysisResponse | null>(null);
  const [fetchError, setFetchError] = useState<string | null>(null);
  const [questionStates, setQuestionStates] = useState<QuestionState[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (result?.follow_up_questions?.length) {
      setQuestionStates(
        result.follow_up_questions.map(() => ({
          draft: "",
          savedAnswer: null,
          skipped: false,
        }))
      );
    }
  }, [result]);

  function updateQuestion(i: number, patch: Partial<QuestionState>) {
    setQuestionStates((prev) =>
      prev.map((q, idx) => (idx === i ? { ...q, ...patch } : q))
    );
  }

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const f = e.target.files?.[0] ?? null;
    setFile(f);
    setResult(null);
    setFetchError(null);
    if (preview) URL.revokeObjectURL(preview);
    setPreview(f ? URL.createObjectURL(f) : null);
  }

  async function handleSubmit() {
    if (!file) return;
    setLoading(true);
    setResult(null);
    setFetchError(null);
    setQuestionStates([]);
    try {
      const form = new FormData();
      form.append("image", file);
      const res = await fetch("/api/profile", { method: "POST", body: form });
      setResult(await res.json());
    } catch {
      setFetchError("Request failed. Check your connection and try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="rounded-xl border border-slate-200/80 bg-white p-5 shadow-sm">
      <h2 className="mb-1 text-lg font-bold text-slate-800">
        LinkedIn Profile Screenshot
      </h2>
      <p className="mb-4 text-sm text-slate-500">
        Upload a screenshot to extract structured profile data.
      </p>

      <div
        className="flex cursor-pointer flex-col items-center justify-center rounded-lg border-2 border-dashed border-slate-200 bg-slate-50 p-6 transition-colors hover:border-[#106bf0]/40 hover:bg-blue-50/60"
        onClick={() => inputRef.current?.click()}
      >
        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={handleFileChange}
        />
        {preview ? (
          <img
            src={preview}
            alt="Selected screenshot"
            className="max-h-52 rounded object-contain"
          />
        ) : (
          <>
            <svg
              className="mb-2 h-8 w-8 text-slate-300"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12"
              />
            </svg>
            <p className="text-sm text-slate-500">Tap to upload or choose photo</p>
            <p className="mt-1 text-xs text-slate-400">JPEG, PNG, WebP — max 10 MB</p>
          </>
        )}
      </div>

      {file && (
        <p className="mt-2 truncate text-xs text-slate-400">{file.name}</p>
      )}

      <button
        onClick={handleSubmit}
        disabled={loading || !file}
        className="mt-3 w-full rounded-full bg-[#106bf0] px-4 py-2.5 text-sm font-bold text-white shadow-lg shadow-blue-500/20 transition-all hover:bg-blue-600 active:translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-50"
      >
        {loading ? "Analyzing…" : "Analyze Screenshot"}
      </button>

      {fetchError && (
        <p className="mt-3 rounded-lg bg-red-50 p-3 text-sm text-red-600">
          {fetchError}
        </p>
      )}

      {!result && !fetchError && !loading && (
        <p className="mt-4 text-xs text-slate-400">
          Results will show name, role, skills, education, and suggested follow-up
          questions.
        </p>
      )}

      {result && (
        <div className="mt-4 space-y-3">
          <ProfileResult result={result} />

          {result.follow_up_questions.length > 0 && (
            <>
              <FollowUpQuestions
                questions={result.follow_up_questions}
                questionStates={questionStates}
                updateQuestion={updateQuestion}
                profile={result.profile}
              />
              <EnrichedContextPreview
                profile={result.profile}
                questions={result.follow_up_questions}
                questionStates={questionStates}
              />
            </>
          )}

          <div className="flex items-center gap-2">
            <ConfidenceBadge value={result.confidence} />
            <span className="rounded-full bg-gray-100 px-2.5 py-0.5 text-xs text-gray-500">
              {result.usability}
            </span>
          </div>

          <details>
            <summary className="cursor-pointer text-xs text-slate-400 hover:text-slate-600">
              Raw JSON
            </summary>
            <JsonBlock data={result} />
          </details>
        </div>
      )}
    </div>
  );
}
