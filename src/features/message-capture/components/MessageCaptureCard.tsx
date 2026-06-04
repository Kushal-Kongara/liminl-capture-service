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
          <MessageResult result={result} />
          {result.graph_preview && (
            <GraphPreview edges={result.graph_preview.edges} />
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
