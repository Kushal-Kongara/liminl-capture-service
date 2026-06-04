import { Hero } from "@/features/landing/components/Hero";
import { FeatureCards } from "@/features/landing/components/FeatureCards";
import { LandingFooter } from "@/features/landing/components/LandingFooter";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 sm:py-24">
        <Hero />
        <FeatureCards />
        <LandingFooter />
      </div>
    </div>
  );
}
