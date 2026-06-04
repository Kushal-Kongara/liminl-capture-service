const FEATURES = [
  {
    title: "Message to structured action",
    description:
      "Type a short message like 'I met Sarah from Stripe' and get back a typed intent, extracted params, and a graph-ready relationship preview.",
  },
  {
    title: "LinkedIn screenshot to profile context",
    description:
      "Upload a profile screenshot and extract name, role, company, past experience, skills, and education — without scraping or storing anything.",
  },
  {
    title: "Personalized onboarding follow-ups",
    description:
      "Claude generates 2–3 follow-up questions grounded in specific profile facts, not generic filler, to complete the onboarding context.",
  },
];

export function FeatureCards() {
  return (
    <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-3">
      {FEATURES.map((f) => (
        <div
          key={f.title}
          className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm"
        >
          <p className="mb-2 text-sm font-semibold text-gray-900">{f.title}</p>
          <p className="text-xs leading-5 text-gray-500">{f.description}</p>
        </div>
      ))}
    </div>
  );
}
