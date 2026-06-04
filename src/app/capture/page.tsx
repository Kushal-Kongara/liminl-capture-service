import type { Metadata } from "next";
import { CaptureShell } from "@/features/capture-workspace/components/CaptureShell";

export const metadata: Metadata = {
  title: "Try Liminl Capture",
  description:
    "Turn messages and LinkedIn profile screenshots into structured onboarding context.",
};

export default function CapturePage() {
  return <CaptureShell />;
}
