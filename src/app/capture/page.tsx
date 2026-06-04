import { MessageCaptureCard } from "@/features/message-capture/components/MessageCaptureCard";
import { ProfileUploadCard } from "@/features/linkedin-profile/components/ProfileUploadCard";

export default function CapturePage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
        <header className="mb-8">
          <h1 className="text-2xl font-bold text-gray-900 sm:text-3xl">
            Liminl Capture Service
          </h1>
          <p className="mt-1.5 text-gray-500">
            Turn messy messages and LinkedIn screenshots into structured onboarding
            context.
          </p>
        </header>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <MessageCaptureCard />
          <ProfileUploadCard />
        </div>
        <p className="mt-8 text-center text-xs text-gray-400">
          Inputs are processed on request. Uploaded screenshots are analyzed in memory
          and are not stored by this trial service.
        </p>
      </div>
    </div>
  );
}
