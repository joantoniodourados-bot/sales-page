import { lazy, Suspense } from "react";
import HeroSection from "@/components/HeroSection";

const BenefitsSection = lazy(() => import("@/components/BenefitsSection"));
const ShowcaseSection = lazy(() => import("@/components/ShowcaseSection"));
const WhatYouReceiveSection = lazy(() => import("@/components/WhatYouReceiveSection"));
const TargetAudienceSection = lazy(() => import("@/components/TargetAudienceSection"));
const TestimonialsSection = lazy(() => import("@/components/TestimonialsSection"));
const ContentSection = lazy(() => import("@/components/ContentSection"));
const GuaranteeSection = lazy(() => import("@/components/GuaranteeSection"));
const FinalCTASection = lazy(() => import("@/components/FinalCTASection"));

function SectionFallback() {
  return <div className="py-12 bg-background animate-pulse" aria-hidden="true" />;
}

export default function Home() {
  return (
    <div className="min-h-screen">
      <HeroSection />
      <Suspense fallback={<SectionFallback />}>
        <BenefitsSection />
      </Suspense>
      <Suspense fallback={<SectionFallback />}>
        <ShowcaseSection />
      </Suspense>
      <Suspense fallback={<SectionFallback />}>
        <WhatYouReceiveSection />
      </Suspense>
      <Suspense fallback={<SectionFallback />}>
        <TargetAudienceSection />
      </Suspense>
      <Suspense fallback={<SectionFallback />}>
        <TestimonialsSection />
      </Suspense>
      <Suspense fallback={<SectionFallback />}>
        <ContentSection />
      </Suspense>
      <Suspense fallback={<SectionFallback />}>
        <GuaranteeSection />
      </Suspense>
      <Suspense fallback={<SectionFallback />}>
        <FinalCTASection />
      </Suspense>
    </div>
  );
}
