"use client";

import { useState } from "react";
import Link from "next/link";
import { MessageCaptureCard } from "@/features/message-capture/components/MessageCaptureCard";
import { ProfileUploadCard } from "@/features/linkedin-profile/components/ProfileUploadCard";

type Tab = "message" | "profile";

const NAV_ITEMS = [
  {
    id: "message" as Tab,
    label: "Message Capture",
    shortLabel: "Message",
    icon: (
      <svg className="w-4 h-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
        />
      </svg>
    ),
  },
  {
    id: "profile" as Tab,
    label: "LinkedIn Profile",
    shortLabel: "LinkedIn",
    icon: (
      <svg className="w-4 h-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
        />
      </svg>
    ),
  },
];

const BACK_ARROW = (
  <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
  </svg>
);

export function CaptureShell() {
  const [activeTab, setActiveTab] = useState<Tab>("message");

  return (
    <div className="min-h-screen bg-slate-50 flex">

      {/* ─── Sidebar — desktop only ─────────────────────────────────── */}
      <aside className="hidden lg:flex flex-col w-60 shrink-0 bg-white border-r border-slate-200">
        {/* Brand */}
        <div className="px-5 py-6 border-b border-slate-100">
          <span className="text-sm font-extrabold tracking-tight text-[#106bf0]">
            Liminl
          </span>
          <p className="mt-0.5 text-[11px] text-slate-400">Capture Workspace</p>
        </div>

        {/* Nav */}
        <nav className="flex-1 px-3 py-4 space-y-1">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-left transition-all ${
                activeTab === item.id
                  ? "bg-blue-50 text-[#106bf0]"
                  : "text-slate-500 hover:bg-slate-50 hover:text-slate-800"
              }`}
            >
              {item.icon}
              {item.label}
            </button>
          ))}
        </nav>

        {/* Sidebar footer */}
        <div className="px-5 py-4 border-t border-slate-100 space-y-2">
          <Link
            href="/"
            className="flex items-center gap-1.5 text-xs text-slate-400 transition-colors hover:text-[#106bf0]"
          >
            {BACK_ARROW}
            Back to landing
          </Link>
          <p className="text-[10px] leading-relaxed text-slate-300">
            Session only. Nothing is stored.
          </p>
        </div>
      </aside>

      {/* ─── Main area ──────────────────────────────────────────────── */}
      <div className="flex-1 flex flex-col min-w-0">

        {/* Header */}
        <header className="shrink-0 flex items-center justify-between gap-4 border-b border-slate-200 bg-white px-5 py-4 sm:px-8">
          <div className="min-w-0">
            <h1 className="truncate text-base font-extrabold tracking-tight text-slate-900">
              Liminl Capture Service
            </h1>
            <p className="mt-0.5 hidden text-xs text-slate-400 sm:block">
              Convert messy user input into structured onboarding context.
            </p>
          </div>
          <Link
            href="/"
            className="shrink-0 inline-flex items-center gap-1.5 rounded-full border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-500 transition-all hover:border-[#106bf0] hover:text-[#106bf0]"
          >
            {BACK_ARROW}
            Home
          </Link>
        </header>

        {/* Mobile tab nav */}
        <div className="shrink-0 flex gap-2 px-4 pt-4 lg:hidden">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`flex flex-1 items-center justify-center gap-2 rounded-xl py-2.5 text-xs font-bold transition-all ${
                activeTab === item.id
                  ? "bg-[#106bf0] text-white shadow-sm shadow-blue-500/20"
                  : "border border-slate-200 bg-white text-slate-500"
              }`}
            >
              {item.icon}
              {item.shortLabel}
            </button>
          ))}
        </div>

        {/* Content panels — both mounted; toggled via CSS to preserve state */}
        <main className="flex-1 overflow-y-auto px-4 py-6 sm:px-8">
          <div className="mx-auto max-w-2xl">
            <div className={activeTab === "message" ? "block" : "hidden"}>
              <MessageCaptureCard />
            </div>
            <div className={activeTab === "profile" ? "block" : "hidden"}>
              <ProfileUploadCard />
            </div>
          </div>
        </main>
      </div>

    </div>
  );
}
