import type { Metadata } from "next";
import HomeHero from "@/components/hero/HomeHero";
import ProblemSection from "@/components/sections/ProblemSection";
import CapabilityPillars from "@/components/sections/CapabilityPillars";
import SolutionsPreview from "@/components/sections/SolutionsPreview";
import AIPreview from "@/components/sections/AIPreview";
import InsightsPreview from "@/components/sections/InsightsPreview";
import HomeCTA from "@/components/sections/HomeCTA";
import GEOBanner from "@/components/sections/GEOBanner";

export const metadata: Metadata = {
  title: "FutureReady Advisors — Build the Company Your Growth Demands",
  description:
    "FutureReady Advisors helps founder-led companies eliminate growth bottlenecks, align leadership teams, and build AI-enabled organizations that scale from $2M to $50M. Now offering GEO (Generative Engine Optimization) services.",
  keywords: [
    "founder-led growth consulting",
    "AI transformation for SMB",
    "growth strategy consulting",
    "execution consulting",
    "digital workforce design",
    "business scaling consultant",
    "GEO optimization",
    "generative engine optimization",
    "AI search optimization",
  ],
  openGraph: {
    title: "FutureReady Advisors — Build the Company Your Growth Demands",
    description:
      "Growth Strategy, Execution Architecture, and AI Transformation for founder-led companies. Now with GEO services.",
  },
};

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <GEOBanner />
      <ProblemSection />
      <CapabilityPillars />
      <SolutionsPreview />
      <AIPreview />
      <InsightsPreview />
      <HomeCTA />
    </>
  );
}
