import Link from "next/link";

export function Header() {
  return (
    <header className="w-full bg-[#106bf0] border-b border-blue-500/20 sticky top-0 z-50 shadow-md">
      <div className="max-w-7xl w-full mx-auto px-8 sm:px-16 lg:px-24 h-20 flex items-center justify-between">
        {/* Left Side: Logo (flex-1 pushes nav to center) */}
        <div className="flex-1 flex justify-start">
          <Link href="/" className="flex items-center">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/landing-wordmark.svg"
              alt="Liminl Logo"
              className="h-7 w-auto object-contain select-none"
            />
          </Link>
        </div>

        {/* Center: Navigation Links */}
        <nav className="hidden md:flex items-center justify-center gap-10 text-sm font-bold text-white/90">
          <Link
            href="/"
            className="relative py-1 hover:text-white transition-colors after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-full after:origin-left after:scale-x-0 after:bg-white after:transition-transform after:duration-200 hover:after:scale-x-100"
          >
            Home
          </Link>
          <a
            href="#how-it-works"
            className="relative py-1 hover:text-white transition-colors after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-full after:origin-left after:scale-x-0 after:bg-white after:transition-transform after:duration-200 hover:after:scale-x-100"
          >
            How it works
          </a>
          <a
            href="#why-now"
            className="relative py-1 hover:text-white transition-colors after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-full after:origin-left after:scale-x-0 after:bg-white after:transition-transform after:duration-200 hover:after:scale-x-100"
          >
            Why now
          </a>
        </nav>

        {/* Right Side: CTA Button (flex-1 pushes nav to center) */}
        <div className="flex-1 flex justify-end">
          <Link
            href="/capture"
            className="inline-flex items-center justify-center px-6 py-2.5 text-sm font-bold text-[#106bf0] bg-white rounded-full hover:bg-blue-50 active:bg-blue-100 transition-colors shadow-sm"
          >
            Click to try
          </Link>
        </div>
      </div>
    </header>
  );
}

