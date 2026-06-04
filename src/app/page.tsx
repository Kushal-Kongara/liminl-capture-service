import Link from "next/link";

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

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 sm:py-24">
        <div className="text-center">
          <h1 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            Liminl Capture Service
          </h1>
          <p className="mt-4 text-lg text-gray-500">
            Turn messy messages and LinkedIn screenshots into structured onboarding
            context.
          </p>
          <p className="mt-3 text-sm text-gray-400">
            This standalone trial service captures user input, extracts structured
            context with Claude, and starts the onboarding conversation with
            personalized follow-up questions.
          </p>
        </div>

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

        <div className="mt-10 flex flex-col items-center gap-3">
          <Link
            href="/capture"
            className="rounded-lg bg-blue-600 px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-blue-700"
          >
            Start capture demo
          </Link>
          <p className="text-xs text-gray-400">
            No login, no database, and uploaded screenshots are not stored by this
            trial service.
          </p>
        </div>
      </div>
    </div>
  );
}
