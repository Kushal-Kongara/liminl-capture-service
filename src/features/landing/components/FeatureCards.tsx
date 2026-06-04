const FEATURES = [
  {
    title: "Message to Structured Action",
    description:
      "Convert raw, informal texts like 'I met Sarah at Stripe' into highly structured variables, relationship actions, and immediate calendar events.",
    icon: (
      <svg
        className="w-6 h-6 text-indigo-600"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
        />
      </svg>
    )
  },
  {
    title: "Screenshot to Profile Context",
    description:
      "Upload cropped LinkedIn profile screenshots to extract names, current positions, past company tenures, and key skills — with zero scraper accounts or storage.",
    icon: (
      <svg
        className="w-6 h-6 text-indigo-600"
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
    )
  },
  {
    title: "Tailored Onboarding Prompts",
    description:
      "Generate context-aware follow-up questions tailored specifically to the user's career path and industry vertical, prompting valuable user responses.",
    icon: (
      <svg
        className="w-6 h-6 text-indigo-600"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
        />
      </svg>
    )
  }
];

export function FeatureCards() {
  return (
    <section className="mt-24 w-full">
      <div className="text-center max-w-2xl mx-auto mb-12">
        <h2 className="text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl">
          Core Capabilities
        </h2>
        <p className="mt-4 text-lg text-gray-500">
          Everything you need to transform messy unstructured user profiles and communication notes into action-oriented database records.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
        {FEATURES.map((f) => (
          <div
            key={f.title}
            className="flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm hover:shadow-md hover:border-indigo-200/60 transition-all duration-200 transform hover:-translate-y-0.5 group"
          >
            <div>
              <div className="mb-5 inline-flex p-3 rounded-xl bg-indigo-50 group-hover:bg-indigo-100/80 transition-colors">
                {f.icon}
              </div>
              <h3 className="mb-2.5 text-base font-bold text-slate-800 tracking-tight">
                {f.title}
              </h3>
              <p className="text-xs leading-relaxed text-slate-500">
                {f.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
