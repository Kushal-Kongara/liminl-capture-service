"use client";

import { useState } from "react";
import type { MessageActionResponse } from "@/types/capture";
import { JsonBlock } from "@/components/ui/JsonBlock";
import { MessageResult } from "./MessageResult";
import { GraphPreview } from "./GraphPreview";

const EXAMPLE_MESSAGES = [
  "I met Sarah from Stripe",
  "add Chicago to my search",
  "had coffee with Sarah, she's at Stripe now",
];

export function MessageCaptureCard() {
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
    <div className="rounded-xl border border-slate-200/80 bg-white p-5 shadow-sm">
      <h2 className="mb-1 text-lg font-bold text-slate-800">Message Capture</h2>
      <p className="mb-4 text-sm text-slate-500">
        Turn a short message into a structured action.
      </p>

      <textarea
        className="w-full resize-none rounded-lg border border-slate-200 bg-slate-50 p-3 text-sm text-slate-900 placeholder-slate-400 focus:border-[#106bf0] focus:outline-none focus:ring-1 focus:ring-[#106bf0]"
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
            className="rounded-full border border-slate-200 bg-white px-2.5 py-0.5 text-xs text-slate-500 transition-colors hover:border-[#106bf0]/40 hover:text-[#106bf0]"
          >
            {ex}
          </button>
        ))}
      </div>

      <button
        onClick={handleSubmit}
        disabled={loading || !message.trim()}
        className="mt-3 w-full rounded-full bg-[#106bf0] px-4 py-2.5 text-sm font-bold text-white shadow-lg shadow-blue-500/20 transition-all hover:bg-blue-600 active:translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-50"
      >
        {loading ? "Analyzing…" : "Analyze Message"}
      </button>

      {fetchError && (
        <p className="mt-3 rounded-lg bg-red-50 p-3 text-sm text-red-600">
          {fetchError}
        </p>
      )}

      {!result && !fetchError && !loading && (
        <p className="mt-4 text-xs text-slate-400">
          Results will show intent, extracted params, confidence, and a graph preview.
        </p>
      )}

      {result && (
        <div className="mt-4 space-y-3">
          <MessageResult result={result} />
          {result.graph_preview && (
            <GraphPreview edges={result.graph_preview.edges} />
          )}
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
