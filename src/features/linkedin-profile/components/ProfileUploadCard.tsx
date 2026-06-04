"use client";

import { useState, useRef } from "react";
import type { ProfileAnalysisResponse } from "@/types/capture";
import { ConfidenceBadge } from "@/components/ui/Badge";
import { JsonBlock } from "@/components/ui/JsonBlock";
import {
  CaptureCard,
  CaptureEmptyHint,
  CaptureSectionHeader,
  getCaptureStep,
  AnalyzeButtonRow,
  PrimaryButton,
  RawDataAccordion,
  ResultsDivider,
  StepStrip,
} from "@/components/ui/CapturePrimitives";
import { ProfileResult } from "./ProfileResult";
import { ProfileScreenshotPreview } from "./ProfileScreenshotPreview";
import { FollowUpQuestions, type QuestionState } from "./FollowUpQuestions";
import { EnrichedContextPreview } from "./EnrichedContextPreview";

function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function buildQuestionStates(questions: string[]): QuestionState[] {
  return questions.map(() => ({
    draft: "",
    savedAnswer: null,
    skipped: false,
  }));
}

export function ProfileUploadCard() {
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<ProfileAnalysisResponse | null>(null);
  const [fetchError, setFetchError] = useState<string | null>(null);
  const [questionStates, setQuestionStates] = useState<QuestionState[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);

  const hasResults = !!result || loading;
  const currentStep = getCaptureStep(!!file, loading, !!result);

  function updateQuestion(i: number, patch: Partial<QuestionState>) {
    setQuestionStates((prev) =>
      prev.map((q, idx) => (idx === i ? { ...q, ...patch } : q))
    );
  }

  function openFilePicker() {
    const input = inputRef.current;
    if (!input) return;
    input.value = "";
    input.click();
  }

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const f = e.target.files?.[0] ?? null;
    setFile(f);
    setResult(null);
    setFetchError(null);
    setQuestionStates([]);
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
      const data: ProfileAnalysisResponse = await res.json();
      setResult(data);
      setQuestionStates(
        data.follow_up_questions?.length
          ? buildQuestionStates(data.follow_up_questions)
          : []
      );
    } catch {
      setFetchError("Request failed. Check your connection and try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <CaptureCard compact={!hasResults}>
      <div>
        <CaptureSectionHeader
          compact={!hasResults}
          eyebrow="Profile"
          title="LinkedIn profile screenshot"
          subtitle="Upload a screenshot to extract structured profile data."
        />

        <StepStrip compact={!hasResults} currentStep={currentStep} />

        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={handleFileChange}
        />

        {preview ? (
          <ProfileScreenshotPreview
            src={preview}
            scanning={loading}
            compact={!!result && !loading}
          />
        ) : (
          <div
            role="button"
            tabIndex={0}
            className={`flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-slate-200 bg-slate-50/80 p-6 transition-colors hover:border-primary/40 hover:bg-blue-50/50 ${
              hasResults ? "min-h-[160px]" : "min-h-[200px] lg:min-h-[220px]"
            }`}
            onClick={openFilePicker}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                openFilePicker();
              }
            }}
          >
            <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-blue-50 text-primary">
              <svg
                className="h-6 w-6"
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
            </div>
            <p className="text-sm font-semibold text-slate-700 sm:text-base">
              Tap to upload or choose photo
            </p>
            <p className="mt-1 text-xs text-slate-400">JPEG, PNG, WebP — max 10 MB</p>
          </div>
        )}

        {file && (
          <p className="mt-2 truncate text-xs text-slate-500">
            {file.name}
            <span className="text-slate-400"> · {formatFileSize(file.size)}</span>
          </p>
        )}

        <AnalyzeButtonRow>
          {file && (
            <button
              type="button"
              onClick={openFilePicker}
              disabled={loading}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-slate-200 bg-white px-6 py-2.5 text-sm font-semibold text-slate-700 shadow-sm transition-colors hover:border-primary/30 hover:bg-blue-50 hover:text-primary disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto sm:max-w-md sm:min-w-[200px]"
            >
              <svg
                className="h-4 w-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                aria-hidden
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12"
                />
              </svg>
              Change photo
            </button>
          )}
          <PrimaryButton
            onClick={handleSubmit}
            disabled={loading || !file}
            loading={loading}
          >
            {loading ? "Analyzing…" : "Analyze screenshot"}
          </PrimaryButton>
        </AnalyzeButtonRow>

        {fetchError && (
          <p className="mt-3 rounded-xl bg-red-50 p-3 text-sm text-red-600 ring-1 ring-red-100">
            {fetchError}
          </p>
        )}

        {!hasResults && !fetchError && (
          <CaptureEmptyHint
            items={[
              {
                color: "primary",
                text: "Name, headline, role, and company extracted from the screenshot",
              },
              {
                color: "teal",
                text: "Skills and experience timeline when visible on the profile",
              },
              {
                color: "orange",
                text: "Personalized follow-up questions to complete onboarding context",
              },
            ]}
          />
        )}
      </div>

      {loading && (
        <ResultsDivider>
          <div className="space-y-3 animate-pulse">
            <div className="h-28 rounded-2xl bg-slate-100" />
            <div className="h-40 rounded-2xl bg-slate-100" />
          </div>
        </ResultsDivider>
      )}

      {result && !loading && (
        <ResultsDivider>
          <div className="space-y-5">
            <ProfileResult result={result} />

            {result.follow_up_questions.length > 0 ? (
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
            ) : (
              result.success &&
              result.is_linkedin_profile && (
                <div className="rounded-2xl border border-slate-100 bg-slate-50/80 p-4 ring-1 ring-slate-100">
                  <p className="text-sm font-semibold text-slate-700">
                    No follow-up questions for this profile
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-slate-500">
                    The screenshot may not include enough background detail for personalized
                    onboarding questions.
                  </p>
                </div>
              )
            )}

            <div className="flex flex-wrap items-center gap-2">
              <ConfidenceBadge value={result.confidence} />
              <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-500">
                {result.usability}
              </span>
            </div>

            <RawDataAccordion>
              <JsonBlock data={result} />
            </RawDataAccordion>
          </div>
        </ResultsDivider>
      )}
    </CaptureCard>
  );
}
