"use client";

interface ProfileScreenshotPreviewProps {
  src: string;
  alt?: string;
  scanning?: boolean;
  compact?: boolean;
}

export function ProfileScreenshotPreview({
  src,
  alt = "Selected screenshot",
  scanning = false,
  compact = false,
}: ProfileScreenshotPreviewProps) {
  return (
    <div
      className={`profile-screenshot-frame relative w-full overflow-hidden rounded-lg ${
        scanning ? "profile-screenshot-scanning" : ""
      }`}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt={alt}
        className={`block w-full bg-slate-100 object-contain object-top ${
          compact ? "max-h-[min(42vh,280px)]" : "max-h-[min(72vh,520px)]"
        } ${scanning ? "opacity-90" : ""}`}
      />

      {scanning && (
        <div
          className="profile-scan-overlay absolute inset-0 pointer-events-none"
          role="status"
          aria-live="polite"
          aria-label="Scanning profile screenshot"
        >
          <div className="profile-scan-vignette absolute inset-0" />
          <div className="profile-scan-grid absolute inset-0" />

          <span className="absolute left-3 top-3 h-6 w-6 border-l-2 border-t-2 border-primary/80 rounded-tl-sm" />
          <span className="absolute right-3 top-3 h-6 w-6 border-r-2 border-t-2 border-primary/80 rounded-tr-sm" />
          <span className="absolute bottom-3 left-3 h-6 w-6 border-b-2 border-l-2 border-[#35B894]/80 rounded-bl-sm" />
          <span className="absolute bottom-3 right-3 h-6 w-6 border-b-2 border-r-2 border-[#35B894]/80 rounded-br-sm" />

          <div className="profile-scan-beam absolute left-0 right-0" />
          <div className="profile-scan-shimmer absolute inset-0" />

          <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 items-center gap-2 rounded-full bg-slate-900/75 px-3 py-1.5 text-xs font-semibold text-white shadow-lg backdrop-blur-sm">
            <span className="profile-scan-pulse-dot h-1.5 w-1.5 rounded-full bg-[#35B894]" />
            Scanning profile
          </div>
        </div>
      )}
    </div>
  );
}
