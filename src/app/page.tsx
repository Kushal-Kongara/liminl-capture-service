import { Header } from "@/features/landing/components/Header";
import { Hero } from "@/features/landing/components/Hero";
import { WhyNow } from "@/features/landing/components/WhyNow";
import { HowItWorks } from "@/features/landing/components/HowItWorks";
import { LandingFooter } from "@/features/landing/components/LandingFooter";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white flex flex-col justify-between">
      <Header />
      <main className="flex-1 w-full flex flex-col">
        <Hero />
        <WhyNow />
        <HowItWorks />
      </main>
      <LandingFooter />
    </div>
  );
}
