"use client";

import { SmoothScroll } from "@/components/velocity/smooth-scroll";
import { LoadingScreen } from "@/components/velocity/loading-screen";
import { CustomCursor } from "@/components/velocity/custom-cursor";
import { BackgroundFX } from "@/components/velocity/background-fx";
import { GlassNavbar } from "@/components/velocity/glass-navbar";
import { HeroSection } from "@/components/velocity/hero-section";
import { StatsBar } from "@/components/velocity/stats-bar";
import { FeaturesSection } from "@/components/velocity/features-section";
import { ServicesSection } from "@/components/velocity/services-section";
import { PortfolioSection } from "@/components/velocity/portfolio-section";
import { PricingSection } from "@/components/velocity/pricing-section";
import { TestimonialsSection } from "@/components/velocity/testimonials-section";
import { FaqSection } from "@/components/velocity/faq-section";
import { CtaSection } from "@/components/velocity/cta-section";
import { GlassFooter } from "@/components/velocity/glass-footer";
import { AuthDialog } from "@/components/velocity/auth-dialog";

export default function Home() {
  return (
    <SmoothScroll>
      <LoadingScreen />
      <CustomCursor />
      <BackgroundFX />

      <div className="relative flex min-h-screen flex-col">
        <GlassNavbar />

        <main className="flex-1">
          <HeroSection />
          <StatsBar />
          <FeaturesSection />
          <ServicesSection />
          <PortfolioSection />
          <PricingSection />
          <TestimonialsSection />
          <FaqSection />
          <CtaSection />
        </main>

        <GlassFooter />
      </div>

      <AuthDialog />
    </SmoothScroll>
  );
}
