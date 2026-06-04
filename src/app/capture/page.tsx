"use client";

import { useState, useRef, useEffect } from "react";
import type { MessageActionResponse, ProfileAnalysisResponse } from "@/types/capture";

const EXAMPLE_MESSAGES = [
  "I met Sarah from Stripe",
  "add Chicago to my search",
  "had coffee with Sarah, she's at Stripe now",
];

function CopyButton({ data }: { data: unknown }) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    await navigator.clipboard.writeText(JSON.stringify(data, null, 2));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <button
      onClick={handleCopy}
      className="rounded px-2 py-0.5 text-xs text-gray-400 transition-colors hover:bg-gray-100 hover:text-gray-600"
    >
      {copied ? "Copied!" : "Copy"}
    </button>
  );
}

function JsonBlock({ data }: { data: unknown }) {
  return (
    <div className="mt-2">
      <div className="mb-1 flex justify-end">
        <CopyButton data={data} />
      </div>
      <pre className="overflow-x-auto rounded-lg bg-gray-900 p-4 text-xs leading-5 text-green-300 font-mono">
        {JSON.stringify(data, null, 2)}
      </pre>
    </div>
  );
}

function ConfidenceBadge({ value }: { value: number }) {
  const pct = Math.round(value * 100);
  const cls =
    pct >= 80
      ? "bg-green-100 text-green-700"
      : pct >= 50
      ? "bg-yellow-100 text-yellow-700"
      : "bg-red-100 text-red-700";
  return (
    <span className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${cls}`}>
      {pct}% confidence
    </span>
  );
}

function MessageSection() {
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<MessageActionResponse | null>(null);
  const [fetchError, setFetchError] = useState<string | null>(null);

  async function handleSubmit() {
    if (!message.trim()) return;
    setLoading(true);
    setResult(null);
    setFetchError(null);
    try {
      const res = await fetch("/api/message", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message }),
      });
      setResult(await res.json());
    } catch {
      setFetchError("Request failed. Check your connection and try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
      <h2 className="mb-1 text-lg font-semibold text-gray-900">Message Capture</h2>
      <p className="mb-4 text-sm text-gray-500">
        Turn a short message into a structured action.
      </p>

      <textarea
        className="w-full resize-none rounded-lg border border-gray-200 bg-gray-50 p-3 text-sm text-gray-900 placeholder-gray-400 focus:border-blue-400 focus:outline-none focus:ring-1 focus:ring-blue-400"
        rows={3}
        placeholder={`"I met Sarah from Stripe" or "add Chicago to my search"`}
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) handleSubmit();
        }}
      />

      <div className="mt-2 flex flex-wrap gap-1.5">
        {EXAMPLE_MESSAGES.map((ex) => (
          <button
            key={ex}
            onClick={() => setMessage(ex)}
            className="rounded-full border border-gray-200 bg-white px-2.5 py-0.5 text-xs text-gray-500 transition-colors hover:border-blue-300 hover:text-blue-600"
          >
            {ex}
          </button>
        ))}
      </div>

      <button
        onClick={handleSubmit}
        disabled={loading || !message.trim()}
        className="mt-3 w-full rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
      >
        {loading ? "Analyzing…" : "Analyze Message"}
      </button>

      {fetchError && (
        <p className="mt-3 rounded-lg bg-red-50 p-3 text-sm text-red-600">
          {fetchError}
        </p>
      )}

      {!result && !fetchError && !loading && (
        <p className="mt-4 text-xs text-gray-400">
          Results will show intent, extracted params, confidence, and a graph preview.
        </p>
      )}

      {result && (
        <div className="mt-4 space-y-3">
          <div className="rounded-lg border border-gray-100 bg-gray-50 p-4 space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="rounded-full bg-blue-100 px-2.5 py-0.5 text-xs font-semibold uppercase tracking-wide text-blue-700">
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
                    className="rounded border border-gray-200 bg-white px-2 py-0.5 text-xs text-gray-600"
                  >
                    <span className="font-medium text-gray-800">{k}:</span>{" "}
                    {String(v)}
                  </span>
                ))}
              </div>
            )}

            {!result.success && result.error && (
              <p className="text-xs text-red-500">{result.error}</p>
            )}
          </div>

          {result.graph_preview && result.graph_preview.edges.length > 0 && (
            <div className="rounded-lg border border-gray-100 bg-gray-50 p-3">
              <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-gray-400">
                Graph Preview
              </p>
              <ul className="space-y-1">
                {result.graph_preview.edges.map((e, i) => (
                  <li key={i} className="text-xs text-gray-600">
                    <span className="font-medium text-gray-800">{e.from}</span>
                    <span className="mx-1 text-gray-400">→ {e.type} →</span>
                    <span className="font-medium text-gray-800">{e.to}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <details>
            <summary className="cursor-pointer text-xs text-gray-400 hover:text-gray-600">
              Raw JSON
            </summary>
            <JsonBlock data={result} />
          </details>
        </div>
      )}
    </div>
  );
}

function ProfileSection() {
  type QuestionState = {
    draft: string;
    savedAnswer: string | null;
    skipped: boolean;
  };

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
    <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
      <h2 className="mb-1 text-lg font-semibold text-gray-900">
        LinkedIn Profile Screenshot
      </h2>
      <p className="mb-4 text-sm text-gray-500">
        Upload a screenshot to extract structured profile data.
      </p>

      <div
        className="flex cursor-pointer flex-col items-center justify-center rounded-lg border-2 border-dashed border-gray-200 bg-gray-50 p-6 transition-colors hover:border-blue-300 hover:bg-blue-50"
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
              className="mb-2 h-8 w-8 text-gray-300"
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
            <p className="text-sm text-gray-500">Tap to upload or choose photo</p>
            <p className="mt-1 text-xs text-gray-400">JPEG, PNG, WebP — max 10 MB</p>
          </>
        )}
      </div>

      {file && (
        <p className="mt-2 truncate text-xs text-gray-400">{file.name}</p>
      )}

      <button
        onClick={handleSubmit}
        disabled={loading || !file}
        className="mt-3 w-full rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
      >
        {loading ? "Analyzing…" : "Analyze Screenshot"}
      </button>

      {fetchError && (
        <p className="mt-3 rounded-lg bg-red-50 p-3 text-sm text-red-600">
          {fetchError}
        </p>
      )}

      {!result && !fetchError && !loading && (
        <p className="mt-4 text-xs text-gray-400">
          Results will show name, role, skills, education, and suggested follow-up questions.
        </p>
      )}

      {result && (
        <div className="mt-4 space-y-3">
          <div
            className={`flex items-start gap-2 rounded-lg p-3 text-sm ${
              result.success
                ? "bg-green-50 text-green-700"
                : "bg-red-50 text-red-600"
            }`}
          >
            <span className="mt-0.5 font-bold">{result.success ? "✓" : "✗"}</span>
            <span>{result.explanation}</span>
          </div>

          {result.success && result.is_linkedin_profile && (
            <div className="rounded-lg border border-gray-100 bg-gray-50 p-4 space-y-3">
              <div>
                {result.profile.name && (
                  <p className="text-base font-semibold text-gray-900">
                    {result.profile.name}
                  </p>
                )}
                {result.profile.headline && (
                  <p className="text-sm text-gray-600">{result.profile.headline}</p>
                )}
                {(result.profile.current_role || result.profile.current_company) && (
                  <p className="text-sm text-gray-500">
                    {[result.profile.current_role, result.profile.current_company]
                      .filter(Boolean)
                      .join(" at ")}
                  </p>
                )}
                {result.profile.location && (
                  <p className="mt-0.5 text-xs text-gray-400">
                    {result.profile.location}
                  </p>
                )}
              </div>

              {result.profile.skills.length > 0 && (
                <div>
                  <p className="mb-1.5 text-xs font-semibold uppercase tracking-wide text-gray-400">
                    Skills
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {result.profile.skills.map((s) => (
                      <span
                        key={s}
                        className="rounded-full bg-blue-50 px-2.5 py-0.5 text-xs text-blue-700"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {result.profile.past_roles.length > 0 && (
                <div>
                  <p className="mb-1.5 text-xs font-semibold uppercase tracking-wide text-gray-400">
                    Experience
                  </p>
                  <ul className="space-y-1.5">
                    {result.profile.past_roles.map((r, i) => (
                      <li key={i} className="text-sm text-gray-600">
                        {r.title && (
                          <span className="font-medium text-gray-800">{r.title}</span>
                        )}
                        {r.company && (
                          <span className="text-gray-500"> at {r.company}</span>
                        )}
                        {r.duration && (
                          <span className="text-xs text-gray-400"> · {r.duration}</span>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {result.profile.education.length > 0 && (
                <div>
                  <p className="mb-1.5 text-xs font-semibold uppercase tracking-wide text-gray-400">
                    Education
                  </p>
                  <ul className="space-y-1.5">
                    {result.profile.education.map((ed, i) => (
                      <li key={i} className="text-sm text-gray-600">
                        {ed.school && (
                          <span className="font-medium text-gray-800">{ed.school}</span>
                        )}
                        {ed.degree && (
                          <span className="text-gray-500"> · {ed.degree}</span>
                        )}
                        {ed.field && (
                          <span className="text-gray-500"> in {ed.field}</span>
                        )}
                        {ed.dates && (
                          <span className="text-xs text-gray-400"> · {ed.dates}</span>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}

          {result.follow_up_questions.length > 0 && questionStates.length === result.follow_up_questions.length && (() => {
            const allResolved = questionStates.every(
              (s) => s.savedAnswer !== null || s.skipped
            );
            const enrichedContext = {
              profile: result.profile,
              follow_up_answers: result.follow_up_questions.map((q, i) => ({
                question: q,
                answer: questionStates[i]?.savedAnswer ?? null,
                skipped: questionStates[i]?.skipped ?? false,
              })),
              storage: "session_only_not_persisted",
            };

            return (
              <div className="space-y-3">
                <div>
                  <p className="mb-0.5 text-sm font-semibold text-gray-800">
                    Personalized follow-up questions
                  </p>
                  <p className="mb-3 text-xs text-gray-500">
                    Based on the visible LinkedIn profile context, Liminl could ask
                    these during onboarding.
                  </p>

                  {(!result.profile.current_company ||
                    result.profile.past_roles.length === 0) && (
                    <p className="mb-3 rounded-lg bg-yellow-50 px-3 py-2 text-xs text-yellow-700">
                      Some profile details were not visible in the screenshot, so
                      these follow-ups help complete onboarding context.
                    </p>
                  )}

                  <ul className="space-y-2">
                    {result.follow_up_questions.map((q, i) => {
                      const qs = questionStates[i];
                      if (!qs) return null;
                      if (qs.skipped) {
                        return (
                          <li
                            key={i}
                            className="rounded-xl border border-gray-100 bg-gray-50 p-3"
                          >
                            <div className="flex items-center justify-between gap-3">
                              <span className="text-xs text-gray-400 line-through">
                                {q}
                              </span>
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
                            onChange={(e) =>
                              updateQuestion(i, { draft: e.target.value })
                            }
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
                    allResolved
                      ? "bg-green-50 text-green-700"
                      : "bg-gray-50 text-gray-500"
                  }`}
                >
                  <p className="font-medium">
                    {allResolved
                      ? "Profile context complete for this session"
                      : "Onboarding context in progress"}
                  </p>
                  <p className="mt-0.5 text-xs opacity-75">
                    Answers are kept only in this browser session for the trial and
                    are not stored.
                  </p>
                </div>

                <details>
                  <summary className="cursor-pointer text-xs text-gray-400 hover:text-gray-600">
                    Enriched context preview
                  </summary>
                  <JsonBlock data={enrichedContext} />
                </details>
              </div>
            );
          })()}

          <div className="flex items-center gap-2">
            <ConfidenceBadge value={result.confidence} />
            <span className="rounded-full bg-gray-100 px-2.5 py-0.5 text-xs text-gray-500">
              {result.usability}
            </span>
          </div>

          <details>
            <summary className="cursor-pointer text-xs text-gray-400 hover:text-gray-600">
              Raw JSON
            </summary>
            <JsonBlock data={result} />
          </details>
        </div>
      )}
    </div>
  );
}

export default function CapturePage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
        <header className="mb-8">
          <h1 className="text-2xl font-bold text-gray-900 sm:text-3xl">
            Liminl Capture Service
          </h1>
          <p className="mt-1.5 text-gray-500">
            Turn messy messages and LinkedIn screenshots into structured onboarding
            context.
          </p>
        </header>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <MessageSection />
          <ProfileSection />
        </div>
        <p className="mt-8 text-center text-xs text-gray-400">
          Inputs are processed on request. Uploaded screenshots are analyzed in memory
          and are not stored by this trial service.
        </p>
      </div>
    </div>
  );
}
