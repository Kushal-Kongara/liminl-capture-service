"use client";

import { useCallback, useRef, useState } from "react";
import type { MessageActionResponse } from "@/types/capture";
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
import { GraphFlowPreview } from "./GraphFlowPreview";
import { MessageResult } from "./MessageResult";
import { MessageVoiceInput } from "./MessageVoiceInput";

const EXAMPLE_MESSAGES = [
  "I met Sarah from Stripe",
  "add Chicago to my search",
  "had coffee with Sarah, she's at Stripe now",
  "I met Alex from Nvidia",
  "I met Jane from Apple",
  "referred by someone at Adobe",
];

export function MessageCaptureCard() {
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<MessageActionResponse | null>(null);
  const [fetchError, setFetchError] = useState<string | null>(null);
  const [showResultPulse, setShowResultPulse] = useState(false);
  const voiceBaseRef = useRef("");

  const hasResults = !!result || loading;

  const handleVoiceTranscript = useCallback(
    (text: string, isFinal: boolean) => {
      if (!text) return;
      if (isFinal) {
        const base = voiceBaseRef.current.trim();
        const combined = base ? `${base} ${text}` : text;
        setMessage(combined);
        voiceBaseRef.current = combined;
      } else {
        const base = voiceBaseRef.current.trim();
        setMessage(base ? `${base} ${text}` : text);
      }
    },
    []
  );

  const handleVoiceStart = useCallback(() => {
    voiceBaseRef.current = message;
  }, [message]);
  const currentStep = getCaptureStep(!!message.trim(), loading, !!result);

  async function handleSubmit() {
    if (!message.trim()) return;
    setLoading(true);
    setResult(null);
    setFetchError(null);
    setShowResultPulse(false);
    try {
      const res = await fetch("/api/message", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message }),
      });
      const data = await res.json();
      setResult(data);
      setShowResultPulse(true);
    } catch {
      setFetchError("Request failed. Check your connection and try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <CaptureCard compact={!hasResults}>
      <CaptureSectionHeader
        compact={!hasResults}
        eyebrow="Message"
        title="Message capture"
        subtitle="Turn a short message into a structured action."
      />

      <StepStrip compact={!hasResults} currentStep={currentStep} />

      <label className="mb-2 block text-xs font-bold uppercase tracking-wider text-slate-400">
        Your message
      </label>
      <div className="relative">
        <textarea
          className={`w-full resize-none rounded-xl border border-slate-200 bg-slate-50/80 p-3.5 pr-14 text-slate-900 placeholder-slate-400 transition-colors focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary ${
            hasResults ? "min-h-[80px] text-sm" : "min-h-[120px] text-base"
          }`}
          rows={hasResults ? 3 : 4}
          placeholder={`"I met Sarah from Stripe" or "add Chicago to my search"`}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) handleSubmit();
          }}
        />
        <div className="absolute right-3 top-3">
          <MessageVoiceInput
            onTranscript={handleVoiceTranscript}
            onListenStart={handleVoiceStart}
            disabled={loading}
          />
        </div>
      </div>
      <p className="mt-1.5 text-xs text-slate-400">
        <span>Tap the mic to speak instead of typing.</span>
        <span className="hidden sm:inline">
          {" "}
          <kbd className="rounded border border-slate-200 bg-slate-50 px-1.5 py-0.5 font-mono text-[10px]">
            ⌘/Ctrl
          </kbd>{" "}
          +{" "}
          <kbd className="rounded border border-slate-200 bg-slate-50 px-1.5 py-0.5 font-mono text-[10px]">
            Enter
          </kbd>{" "}
          to analyze
        </span>
      </p>

      <div className="mt-4">
        <p className="mb-2 text-xs font-bold uppercase tracking-wider text-slate-400">
          Try an example
        </p>
        <div className="flex flex-wrap gap-2">
          {EXAMPLE_MESSAGES.map((ex) => (
            <button
              key={ex}
              type="button"
              onClick={() => setMessage(ex)}
              className="max-w-full rounded-full border border-blue-100/60 bg-blue-50 px-3 py-1.5 text-left text-xs font-medium text-primary transition-colors hover:border-primary/30 hover:bg-blue-100/60"
            >
              {ex}
            </button>
          ))}
        </div>
      </div>

      <AnalyzeButtonRow>
        <PrimaryButton
          onClick={handleSubmit}
          disabled={loading || !message.trim()}
          loading={loading}
        >
          {loading ? "Analyzing…" : "Analyze message"}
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
              text: "Intent classification — what action Liminl inferred from your message",
            },
            {
              color: "teal",
              text: "Extracted parameters — names, companies, locations, and other entities",
            },
            {
              color: "orange",
              text: "Animated relationship flow — You → person → company with logos",
            },
          ]}
        />
      )}

      {loading && (
        <ResultsDivider>
          <div className="space-y-3 animate-pulse">
            <div className="h-24 rounded-2xl bg-slate-100" />
            <div className="h-40 rounded-2xl bg-slate-100" />
          </div>
        </ResultsDivider>
      )}

      {result && !loading && (
        <ResultsDivider pulse={showResultPulse}>
          <div className="space-y-4">
            <MessageResult result={result} />
            {result.graph_preview && result.graph_preview.edges.length > 0 && (
              <GraphFlowPreview
                key={JSON.stringify(result.graph_preview)}
                nodes={result.graph_preview.nodes}
                edges={result.graph_preview.edges}
                pulse={showResultPulse}
                companyHint={
                  typeof result.params.company === "string"
                    ? result.params.company
                    : undefined
                }
              />
            )}
            <RawDataAccordion>
              <JsonBlock data={result} />
            </RawDataAccordion>
          </div>
        </ResultsDivider>
      )}
    </CaptureCard>
  );
}
