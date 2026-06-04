"use client";

import { useState } from "react";
import { CopyButton } from "@/components/ui/CopyButton";

// Mock data for Message Capture
const MESSAGE_EXAMPLES = [
  {
    id: "stripe",
    label: "Sarah from Stripe",
    input: "Met Sarah from Stripe at SF tech mixer. She manages developer platform relations. We should follow up about their new checkout API next Tuesday.",
    intent: "add_contact",
    confidence: 0.94,
    explanation: "User met Sarah (Stripe, Dev Platform Relations) and scheduled a Tuesday follow-up about checkout APIs.",
    params: {
      name: "Sarah",
      company: "Stripe",
      role: "Dev Platform Relations Manager",
      action_item: "Follow up about checkout API next Tuesday",
      location: "SF Tech Mixer"
    },
    graph: {
      nodes: [
        { id: "user", label: "You", type: "user" },
        { id: "sarah", label: "Sarah", type: "person" },
        { id: "stripe", label: "Stripe", type: "company" }
      ],
      edges: [
        { from: "user", to: "sarah", label: "met_at (SF Tech Mixer)" },
        { from: "sarah", to: "stripe", label: "works_at" },
        { from: "user", to: "stripe", label: "partner_interest" }
      ]
    }
  },
  {
    id: "sequoia",
    label: "Dave from Sequoia",
    input: "Pitching Dave from Sequoia Capital tomorrow. Need to prepare the seed deck. Focus on our 40% MoM growth rate and enterprise pipeline.",
    intent: "prepare_pitch",
    confidence: 0.91,
    explanation: "User is pitching Dave at Sequoia Capital tomorrow. Prepares seed deck focusing on MoM growth & enterprise pipeline.",
    params: {
      name: "Dave",
      company: "Sequoia Capital",
      role: "Partner",
      date: "Tomorrow",
      focus_points: ["40% MoM growth", "enterprise pipeline"]
    },
    graph: {
      nodes: [
        { id: "user", label: "You", type: "user" },
        { id: "dave", label: "Dave", type: "person" },
        { id: "sequoia", label: "Sequoia Capital", type: "company" }
      ],
      edges: [
        { from: "user", to: "dave", label: "pitching (Tomorrow)" },
        { from: "dave", to: "sequoia", label: "partner_at" },
        { from: "user", to: "sequoia", label: "investor_target" }
      ]
    }
  },
  {
    id: "openai",
    label: "Alex from OpenAI",
    input: "Alex from OpenAI agreed to connect our technical teams. Let's introduce our CTO Elena for a partner API discussion early next week.",
    intent: "request_intro",
    confidence: 0.96,
    explanation: "User is requesting introduction between Elena (CTO) and Alex (OpenAI) for partner API discussions next week.",
    params: {
      name: "Alex",
      company: "OpenAI",
      target_intro: "Elena (CTO)",
      purpose: "Partner API discussion",
      timeline: "Early next week"
    },
    graph: {
      nodes: [
        { id: "user", label: "You", type: "user" },
        { id: "alex", label: "Alex", type: "person" },
        { id: "openai", label: "OpenAI", type: "company" },
        { id: "elena", label: "Elena", type: "team" }
      ],
      edges: [
        { from: "user", to: "alex", label: "connected_with" },
        { from: "alex", to: "openai", label: "works_at" },
        { from: "user", to: "elena", label: "teammate (CTO)" },
        { from: "elena", to: "alex", label: "needs_intro_to" }
      ]
    }
  }
];

// Mock data for Profile Capture
const PROFILE_EXAMPLES = [
  {
    id: "vercel",
    label: "Senior Dev @ Vercel",
    imageMock: {
      name: "Marcus Chen",
      headline: "Staff Software Engineer at Vercel | Next.js Core Contributor",
      avatarBg: "bg-slate-800 text-white",
      location: "San Francisco Bay Area",
      skills: ["Next.js", "React", "TypeScript", "Performance Tuning", "Server Components"],
      experience: "Staff Software Engineer @ Vercel (2 yrs) | Senior Engineer @ Stripe (3 yrs)"
    },
    extracted: {
      name: "Marcus Chen",
      headline: "Staff Software Engineer at Vercel | Next.js Core Contributor",
      location: "San Francisco Bay Area",
      current_role: {
        title: "Staff Software Engineer",
        company: "Vercel",
        duration: "2 years"
      },
      past_experience: [
        { title: "Senior Software Engineer", company: "Stripe", duration: "3 years" }
      ],
      skills: ["Next.js", "React", "TypeScript", "Performance Optimization", "React Server Components"],
      confidence: 0.98
    },
    questions: [
      "Marcus, given your transition from Stripe's API infrastructure to Next.js Core at Vercel, how do you see React Server Components altering standard API design patterns for startups?",
      "Vercel operates heavily at the edge. At Stripe, you dealt with global transactional states. What are the key bottlenecks you experience when coordinating global state in edge-native Next.js apps?"
    ]
  },
  {
    id: "fintech",
    label: "Founder @ PayFlow",
    imageMock: {
      name: "Sarah Jenkins",
      headline: "Co-Founder & CEO at PayFlow | YC W24 | Ex-Product Lead at Plaid",
      avatarBg: "bg-indigo-900 text-indigo-100",
      location: "New York City Metropolitan Area",
      skills: ["Fintech APIs", "Product Strategy", "Venture Capital", "B2B SaaS", "Open Banking"],
      experience: "Co-Founder & CEO @ PayFlow (1 yr) | Product Lead - Auth @ Plaid (4 yrs)"
    },
    extracted: {
      name: "Sarah Jenkins",
      headline: "Co-Founder & CEO at PayFlow | YC W24 | Ex-Product Lead at Plaid",
      location: "New York City Metropolitan Area",
      current_role: {
        title: "Co-Founder & CEO",
        company: "PayFlow",
        duration: "1 year"
      },
      past_experience: [
        { title: "Product Lead - Auth Product", company: "Plaid", duration: "4 years" }
      ],
      skills: ["Fintech APIs", "Product Strategy", "Venture Capital", "B2B SaaS", "Open Banking"],
      confidence: 0.95
    },
    questions: [
      "Sarah, building PayFlow in YC W24 after leading Plaid's Auth team gives you a unique viewpoint. What critical friction points in Plaid's core Auth stack inspired you to build a new payment stream?",
      "Transitioning from scaling an established fintech giant's product to founder-led selling in B2B SaaS is a massive shift. What has been the most surprising change in how enterprise buyers evaluate fintech integrations today?"
    ]
  }
];

export function VisualDemo() {
  const [activeTab, setActiveTab] = useState<"message" | "profile">("message");
  const [messageIndex, setMessageIndex] = useState(0);
  const [profileIndex, setProfileIndex] = useState(0);

  const activeMessage = MESSAGE_EXAMPLES[messageIndex];
  const activeProfile = PROFILE_EXAMPLES[profileIndex];

  return (
    <section className="mt-20 w-full">
      <div className="text-center max-w-2xl mx-auto mb-10">
        <span className="px-3 py-1 text-xs font-semibold text-indigo-600 bg-indigo-50 border border-indigo-200 rounded-full inline-block mb-3">
          Interactive Teaser
        </span>
        <h2 className="text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl">
          See the Extraction in Action
        </h2>
        <p className="mt-4 text-lg text-gray-500">
          Click the tabs below to test how Claude-powered processing instantly parses inputs into structured objects and relationship nodes.
        </p>
      </div>

      {/* Tabs Selector */}
      <div className="flex justify-center mb-8">
        <div className="flex p-1 bg-gray-100 rounded-xl border border-gray-200 shadow-inner">
          <button
            onClick={() => setActiveTab("message")}
            className={`flex items-center gap-2 px-5 py-2.5 text-sm font-medium rounded-lg transition-all ${
              activeTab === "message"
                ? "bg-white text-indigo-600 shadow-sm"
                : "text-gray-600 hover:text-indigo-600"
            }`}
          >
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z"
              />
            </svg>
            Message Capture
          </button>
          <button
            onClick={() => setActiveTab("profile")}
            className={`flex items-center gap-2 px-5 py-2.5 text-sm font-medium rounded-lg transition-all ${
              activeTab === "profile"
                ? "bg-white text-indigo-600 shadow-sm"
                : "text-gray-600 hover:text-indigo-600"
            }`}
          >
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
              />
            </svg>
            LinkedIn Screenshot
          </button>
        </div>
      </div>

      {/* Main Interactive Sandbox */}
      <div className="bg-white border border-gray-200 rounded-2xl shadow-xl overflow-hidden max-w-5xl mx-auto">
        {/* Mock Browser Header */}
        <div className="bg-gray-50 border-b border-gray-100 px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <span className="w-3.5 h-3.5 rounded-full bg-red-400"></span>
            <span className="w-3.5 h-3.5 rounded-full bg-yellow-400"></span>
            <span className="w-3.5 h-3.5 rounded-full bg-green-400"></span>
          </div>
          <div className="px-6 py-1 bg-gray-100 rounded-lg text-xs text-gray-400 font-mono select-none">
            {activeTab === "message" ? "api/message/preview" : "api/profile/preview"}
          </div>
          <div className="w-12"></div>
        </div>

        {/* Tab Content 1: Message Capture */}
        {activeTab === "message" && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-0 divide-y lg:divide-y-0 lg:divide-x divide-gray-100">
            {/* Left Sandbox Panel */}
            <div className="lg:col-span-5 p-6 bg-gray-50/50 flex flex-col justify-between">
              <div>
                <h3 className="text-sm font-semibold text-gray-700 uppercase tracking-wider mb-3">
                  1. Choose Sample Message
                </h3>
                <div className="flex flex-col gap-2 mb-6">
                  {MESSAGE_EXAMPLES.map((ex, index) => (
                    <button
                      key={ex.id}
                      onClick={() => setMessageIndex(index)}
                      className={`text-left px-4 py-3 rounded-lg border text-sm transition-all ${
                        messageIndex === index
                          ? "bg-indigo-50 border-indigo-200 text-indigo-900 font-medium"
                          : "bg-white border-gray-200 text-gray-600 hover:bg-gray-50"
                      }`}
                    >
                      {ex.label}
                    </button>
                  ))}
                </div>

                <h3 className="text-sm font-semibold text-gray-700 uppercase tracking-wider mb-2">
                  Input String
                </h3>
                <div className="relative rounded-xl border border-gray-200 bg-white p-4 text-sm text-gray-700 shadow-inner font-sans min-h-[120px] leading-relaxed">
                  {activeMessage.input}
                  <span className="absolute bottom-2 right-2 text-[10px] text-gray-400 uppercase font-mono">
                    raw_text
                  </span>
                </div>
              </div>

              <div className="mt-6 pt-6 border-t border-gray-100 text-xs text-gray-400 flex items-center gap-2">
                <svg
                  className="w-4 h-4 text-green-500 shrink-0"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                  />
                </svg>
                Extracts intent & variables instantly without storing data.
              </div>
            </div>

            {/* Right Sandbox Panel */}
            <div className="lg:col-span-7 p-6 flex flex-col gap-6">
              {/* Intent and confidence header */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-100 pb-4">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider">
                    Extracted Intent:
                  </span>
                  <code className="px-2 py-0.5 rounded bg-indigo-50 border border-indigo-100 text-indigo-600 font-mono text-xs font-semibold">
                    {activeMessage.intent}
                  </code>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider">
                    Confidence:
                  </span>
                  <span className="px-2 py-0.5 rounded bg-green-50 border border-green-100 text-green-700 text-xs font-semibold font-mono">
                    {Math.round(activeMessage.confidence * 100)}%
                  </span>
                </div>
              </div>

              {/* JSON preview & Graph Preview Tabs */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Parameters panel */}
                <div>
                  <h4 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">
                    Parsed Parameters
                  </h4>
                  <div className="rounded-lg border border-gray-100 bg-gray-50 p-4 font-mono text-xs text-gray-700 min-h-[180px] flex flex-col gap-2">
                    {Object.entries(activeMessage.params).map(([key, val]) => (
                      <div key={key} className="border-b border-gray-200/50 pb-1.5 last:border-b-0">
                        <span className="text-indigo-600 font-medium">{key}:</span>{" "}
                        <span className="text-gray-800">
                          {Array.isArray(val) ? `[${val.join(", ")}]` : String(val)}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Micro Relationship Graph visualization */}
                <div>
                  <h4 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">
                    Relationship Graph Preview
                  </h4>
                  <div className="rounded-lg border border-gray-100 bg-gray-900/5 p-4 min-h-[180px] flex flex-col justify-center gap-3 relative overflow-hidden">
                    <div className="absolute inset-0 bg-grid-slate-100 [mask-image:linear-gradient(0deg,white,rgba(255,255,255,0.6))]" />
                    <div className="relative flex flex-wrap justify-center items-center gap-3">
                      {activeMessage.graph.nodes.map((node) => (
                        <div
                          key={node.id}
                          className={`px-3 py-1.5 rounded-lg border text-xs font-medium shadow-sm flex items-center gap-1.5 ${
                            node.type === "user"
                              ? "bg-slate-800 text-white border-slate-900"
                              : node.type === "person"
                              ? "bg-indigo-50 border-indigo-200 text-indigo-700"
                              : "bg-emerald-50 border-emerald-200 text-emerald-700"
                          }`}
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-current"></span>
                          {node.label}
                        </div>
                      ))}
                    </div>
                    {/* Visual connection tags */}
                    <div className="relative flex flex-col gap-1 border-t border-gray-200/50 pt-2 text-[10px] text-gray-500 max-h-[80px] overflow-y-auto font-mono">
                      {activeMessage.graph.edges.map((edge, idx) => (
                        <div key={idx} className="flex justify-between items-center bg-white px-2 py-0.5 rounded border border-gray-100">
                          <span>{edge.from} ➔ {edge.to}</span>
                          <span className="text-indigo-500 font-semibold">{edge.label}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* JSON preview */}
              <div>
                <div className="flex justify-between items-center mb-1">
                  <h4 className="text-xs font-bold text-gray-500 uppercase tracking-wider">
                    Full JSON Response (API payload)
                  </h4>
                  <CopyButton data={activeMessage} />
                </div>
                <pre className="overflow-x-auto rounded-lg bg-slate-950 p-4 text-[10px] sm:text-xs leading-relaxed text-emerald-400 font-mono max-h-[160px]">
                  {JSON.stringify(
                    {
                      success: true,
                      intent: activeMessage.intent,
                      confidence: activeMessage.confidence,
                      explanation: activeMessage.explanation,
                      params: activeMessage.params,
                      graph_preview: activeMessage.graph
                    },
                    null,
                    2
                  )}
                </pre>
              </div>
            </div>
          </div>
        )}

        {/* Tab Content 2: LinkedIn Screenshot */}
        {activeTab === "profile" && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-0 divide-y lg:divide-y-0 lg:divide-x divide-gray-100">
            {/* Left Sandbox Panel: Mock Screen upload */}
            <div className="lg:col-span-5 p-6 bg-gray-50/50 flex flex-col justify-between">
              <div>
                <h3 className="text-sm font-semibold text-gray-700 uppercase tracking-wider mb-3">
                  1. Choose Sample Profile
                </h3>
                <div className="flex flex-col gap-2 mb-6">
                  {PROFILE_EXAMPLES.map((ex, index) => (
                    <button
                      key={ex.id}
                      onClick={() => setProfileIndex(index)}
                      className={`text-left px-4 py-3 rounded-lg border text-sm transition-all ${
                        profileIndex === index
                          ? "bg-indigo-50 border-indigo-200 text-indigo-900 font-medium"
                          : "bg-white border-gray-200 text-gray-600 hover:bg-gray-50"
                      }`}
                    >
                      {ex.label}
                    </button>
                  ))}
                </div>

                <h3 className="text-sm font-semibold text-gray-700 uppercase tracking-wider mb-3">
                  Uploaded Screenshot
                </h3>
                {/* Mock Screenshot Card */}
                <div className="border border-dashed border-gray-300 rounded-xl bg-white p-4 shadow-sm relative overflow-hidden flex flex-col items-center">
                  <div className="w-full flex items-center justify-between border-b border-gray-100 pb-3 mb-3">
                    <div className="flex items-center gap-2">
                      <div className="w-5 h-5 rounded-md bg-blue-600 flex items-center justify-center text-white text-[10px] font-bold">
                        in
                      </div>
                      <span className="text-[10px] text-gray-400 font-medium">LinkedIn Profile Capture</span>
                    </div>
                    <span className="text-[9px] text-green-500 font-semibold bg-green-50 border border-green-100 px-1.5 py-0.5 rounded">
                      Uploaded_Screen.png
                    </span>
                  </div>

                  <div className="w-full flex items-start gap-3">
                    <div className={`w-12 h-12 rounded-full shrink-0 ${activeProfile.imageMock.avatarBg} flex items-center justify-center font-bold text-sm shadow`}>
                      {activeProfile.imageMock.name.split(" ").map(n => n[0]).join("")}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-xs font-bold text-gray-800">{activeProfile.imageMock.name}</div>
                      <div className="text-[10px] text-gray-500 mt-0.5 leading-snug line-clamp-2">
                        {activeProfile.imageMock.headline}
                      </div>
                      <div className="text-[9px] text-gray-400 mt-1">{activeProfile.imageMock.location}</div>
                    </div>
                  </div>

                  <div className="w-full mt-3 pt-3 border-t border-gray-100">
                    <div className="text-[9px] font-semibold text-gray-400 uppercase tracking-wider mb-1">
                      Brief Experience:
                    </div>
                    <div className="text-[10px] text-gray-600 leading-snug font-sans truncate">
                      {activeProfile.imageMock.experience}
                    </div>
                  </div>

                  <div className="w-full mt-2">
                    <div className="text-[9px] font-semibold text-gray-400 uppercase tracking-wider mb-1">
                      Featured Skills:
                    </div>
                    <div className="flex flex-wrap gap-1">
                      {activeProfile.imageMock.skills.slice(0, 3).map((skill) => (
                        <span key={skill} className="px-1.5 py-0.5 bg-gray-100 text-gray-600 text-[8px] rounded border border-gray-200">
                          {skill}
                        </span>
                      ))}
                      <span className="text-[8px] text-gray-400 font-semibold align-middle px-1">
                        +{activeProfile.imageMock.skills.length - 3} more
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-6 border-t border-gray-100 text-xs text-gray-400 flex items-center gap-2">
                <svg
                  className="w-4 h-4 text-green-500 shrink-0"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                  />
                </svg>
                Images are parsed on demand. No storage or scraping.
              </div>
            </div>

            {/* Right Sandbox Panel: Extracted details & questions */}
            <div className="lg:col-span-7 p-6 flex flex-col gap-6">
              {/* Extraction header */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-100 pb-4">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider">
                    Parsing:
                  </span>
                  <span className="text-xs font-bold text-gray-800 font-sans">
                    {activeProfile.extracted.name}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider">
                    Confidence:
                  </span>
                  <span className="px-2 py-0.5 rounded bg-green-50 border border-green-100 text-green-700 text-xs font-semibold font-mono">
                    {Math.round(activeProfile.extracted.confidence * 100)}%
                  </span>
                </div>
              </div>

              {/* Extracted Details & Claude Questions */}
              <div className="flex flex-col gap-4">
                <div>
                  <h4 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">
                    Extracted Profile Context
                  </h4>
                  <div className="rounded-lg border border-gray-100 bg-gray-50 p-4 text-xs font-sans text-gray-700 flex flex-col gap-3">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <span className="text-[10px] text-gray-400 font-bold uppercase block">Current Role</span>
                        <span className="font-semibold text-gray-800">
                          {activeProfile.extracted.current_role.title} at {activeProfile.extracted.current_role.company}
                        </span>
                      </div>
                      <div>
                        <span className="text-[10px] text-gray-400 font-bold uppercase block">Past Experience</span>
                        <span className="font-medium text-gray-600">
                          {activeProfile.extracted.past_experience[0]?.title} at {activeProfile.extracted.past_experience[0]?.company}
                        </span>
                      </div>
                    </div>
                    <div>
                      <span className="text-[10px] text-gray-400 font-bold uppercase block mb-1">Key Skills Extracted</span>
                      <div className="flex flex-wrap gap-1.5">
                        {activeProfile.extracted.skills.map((skill) => (
                          <span key={skill} className="px-2 py-0.5 bg-indigo-50 border border-indigo-100 text-indigo-700 font-medium text-[10px] rounded">
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                <div>
                  <h4 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">
                    Claude Generated Onboarding Questions
                  </h4>
                  <div className="flex flex-col gap-3">
                    {activeProfile.questions.map((q, idx) => (
                      <div key={idx} className="flex gap-2.5 items-start p-3 bg-gradient-to-r from-violet-50 to-indigo-50/30 border border-violet-100 rounded-xl">
                        <div className="w-5 h-5 rounded-full bg-violet-600 text-white flex items-center justify-center text-[10px] font-bold shrink-0 mt-0.5">
                          {idx + 1}
                        </div>
                        <p className="text-xs text-slate-700 leading-relaxed font-medium">
                          &ldquo;{q}&rdquo;
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* JSON preview */}
              <div>
                <div className="flex justify-between items-center mb-1">
                  <h4 className="text-xs font-bold text-gray-500 uppercase tracking-wider">
                    Full JSON Response (API payload)
                  </h4>
                  <CopyButton data={activeProfile} />
                </div>
                <pre className="overflow-x-auto rounded-lg bg-slate-950 p-4 text-[10px] sm:text-xs leading-relaxed text-emerald-400 font-mono max-h-[160px]">
                  {JSON.stringify(
                    {
                      success: true,
                      extracted: activeProfile.extracted,
                      onboarding_questions: activeProfile.questions
                    },
                    null,
                    2
                  )}
                </pre>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
