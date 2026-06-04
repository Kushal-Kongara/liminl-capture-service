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

  function handleClick() {
    if (listening) {
      stop();
      return;
    }
    onListenStart?.();
    toggle(onTranscript);
  }

  return (
    <div className="flex flex-col items-end gap-1">
      <button
        type="button"
        disabled={disabled}
        onClick={handleClick}
        className={`flex items-center justify-center rounded-full border font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-primary/40 disabled:cursor-not-allowed disabled:opacity-50 ${
          listening
            ? "h-9 gap-1.5 border-red-300 bg-red-500 px-3 text-xs text-white shadow-sm ring-2 ring-red-200/60 hover:bg-red-600"
            : "h-10 w-10 border-slate-200 bg-white text-slate-600 hover:border-primary/30 hover:bg-blue-50 hover:text-primary"
        }`}
        aria-label={listening ? "Stop voice input" : "Start voice input"}
        title={listening ? "Stop listening" : "Speak your message"}
      >
        {listening ? (
          <>
            <svg
              className="h-3.5 w-3.5 shrink-0"
              fill="currentColor"
              viewBox="0 0 24 24"
              aria-hidden
            >
              <rect x="6" y="6" width="12" height="12" rx="1" />
            </svg>
            <span>Stop</span>
          </>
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
