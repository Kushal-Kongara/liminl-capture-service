"use client";

import { useSpeechRecognition } from "@/hooks/useSpeechRecognition";

interface MessageVoiceInputProps {
  onTranscript: (text: string, isFinal: boolean) => void;
  onListenStart?: () => void;
  disabled?: boolean;
}

export function MessageVoiceInput({
  onTranscript,
  onListenStart,
  disabled = false,
}: MessageVoiceInputProps) {
  const { supported, listening, error, toggle, stop } = useSpeechRecognition();

  if (!supported) return null;

  return (
    <div className="flex flex-col items-end gap-1">
      <button
        type="button"
        disabled={disabled}
        onClick={() => {
          if (listening) stop();
          else {
            onListenStart?.();
            toggle(onTranscript);
          }
        }}
        className={`flex h-10 w-10 items-center justify-center rounded-full border transition-colors focus:outline-none focus:ring-2 focus:ring-primary/40 disabled:cursor-not-allowed disabled:opacity-50 ${
          listening
            ? "border-red-200 bg-red-50 text-red-600 ring-2 ring-red-200/60"
            : "border-slate-200 bg-white text-slate-600 hover:border-primary/30 hover:bg-blue-50 hover:text-primary"
        }`}
        aria-label={listening ? "Stop voice input" : "Start voice input"}
        title={listening ? "Stop listening" : "Speak your message"}
      >
        {listening ? (
          <span className="relative flex h-3 w-3">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red-400 opacity-75" />
            <span className="relative inline-flex h-3 w-3 rounded-full bg-red-500" />
          </span>
        ) : (
          <svg
            className="h-5 w-5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            aria-hidden
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z"
            />
          </svg>
        )}
      </button>
      {listening && (
        <span className="text-[10px] font-medium text-red-600">Listening…</span>
      )}
      {error && (
        <span className="max-w-[140px] text-right text-[10px] text-red-600">
          {error}
        </span>
      )}
    </div>
  );
}
