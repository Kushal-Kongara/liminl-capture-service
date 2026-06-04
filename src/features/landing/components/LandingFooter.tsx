import Link from "next/link";

export function LandingFooter() {
  return (
    <footer className="mt-8 bg-[#106bf0] w-full flex flex-col border-t border-blue-500/20">
      {/* Footer Text Content */}
      <div className="w-full py-12 px-8 sm:px-16 lg:px-24">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
          {/* Left branding */}
          <div className="text-center md:text-left">
            <span className="text-sm font-extrabold tracking-tight text-white">
              Liminl Capture Service
            </span>
            <p className="text-[11px] text-blue-200/80 mt-1">
              © {new Date().getFullYear()} Liminl. All rights reserved. standalone trial.
            </p>
          </div>

          {/* Center CTA link */}
          <div className="flex flex-col items-center gap-2">
            <Link
              href="/capture"
              className="inline-flex items-center gap-1.5 px-6 py-3 text-sm font-bold text-[#106bf0] bg-white rounded-full hover:bg-blue-50 active:bg-blue-100 transition-colors shadow-md shadow-black/10"
            >
              Start Capture Demo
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
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </Link>
          </div>

          {/* Right disclosures */}
          <div className="text-center md:text-right max-w-xs">
            <p className="text-[10px] leading-relaxed text-blue-200/80 font-medium">
              Privacy Guarantee: All processed messages and screenshot files are held solely in memory, sent securely to Claude for analysis, and instantly deleted. No database connection is present.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
