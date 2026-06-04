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
      <svg className="h-5 w-5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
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
      <svg className="h-5 w-5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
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
  <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
  </svg>
);

export function CaptureShell() {
  const [activeTab, setActiveTab] = useState<Tab>("message");

  return (
    <div className="flex min-h-dvh bg-slate-50">
      {/* Sidebar — fixed full height, desktop only */}
      <aside className="sticky top-0 hidden h-dvh w-72 shrink-0 flex-col border-r border-blue-500/20 bg-primary shadow-lg lg:flex">
        <div className="border-b border-blue-500/20 px-7 py-8">
          <Link href="/" className="inline-block">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/landing-wordmark.svg"
              alt="Liminl"
              className="h-8 w-auto object-contain select-none"
            />
          </Link>
          <p className="mt-3 text-xs font-medium text-blue-200/80">Capture workspace</p>
        </div>

        <nav className="flex-1 space-y-1.5 px-4 py-6">
          {NAV_ITEMS.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveTab(item.id)}
                className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left text-[15px] transition-all ${
                  isActive
                    ? "bg-white/15 font-bold text-white shadow-sm"
                    : "font-medium text-white/75 hover:bg-white/10 hover:text-white"
                }`}
              >
                {item.icon}
                {item.label}
              </button>
            );
          })}
        </nav>

        <div className="space-y-3 border-t border-blue-500/20 px-7 py-6">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full border border-white/30 px-4 py-2 text-sm font-semibold text-white/80 transition-all hover:bg-white/10 hover:text-white"
          >
            {BACK_ARROW}
            Back to landing
          </Link>
          <p className="text-[11px] leading-relaxed text-blue-200/70">
            Session only. Nothing is stored.
          </p>
        </div>
      </aside>

      {/* Main area */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Mobile nav — compact row inside main, no top bar */}
        <div className="flex shrink-0 items-center gap-2 border-b border-slate-100 bg-white px-4 py-3 lg:hidden">
          <div className="flex min-w-0 flex-1 gap-2">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveTab(item.id)}
                className={`flex min-h-[44px] flex-1 items-center justify-center gap-1.5 rounded-full py-2.5 text-xs font-bold transition-all ${
                  activeTab === item.id
                    ? "bg-primary text-white shadow-sm shadow-blue-500/20"
                    : "border border-slate-200 bg-white text-slate-500"
                }`}
              >
                {item.icon}
                {item.shortLabel}
              </button>
            ))}
          </div>
          <Link
            href="/"
            className="inline-flex min-h-[44px] shrink-0 items-center gap-1 rounded-full border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-500 transition-colors hover:border-primary/30 hover:text-primary"
          >
            {BACK_ARROW}
            Home
          </Link>
        </div>

        <main className="flex-1 overflow-y-auto bg-white py-4 pb-6 sm:py-6 lg:py-8">
          <div className="mx-auto w-full max-w-7xl px-4 sm:px-8 lg:px-16">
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
