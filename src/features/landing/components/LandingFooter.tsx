import Link from "next/link";

export function LandingFooter() {
  return (
    <div className="mt-10 flex flex-col items-center gap-3">
      <Link
        href="/capture"
        className="rounded-lg bg-blue-600 px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-blue-700"
      >
        Start capture demo
      </Link>
      <p className="text-xs text-gray-400">
        No login, no database, and uploaded screenshots are not stored by this trial
        service.
      </p>
    </div>
  );
}
