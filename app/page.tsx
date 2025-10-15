"use client"
import { HeroSection } from "@/components/hero-section"
import { MissionSection } from "@/components/mission-section"
import { EquitySection } from "@/components/equity-section"
import { LevyCalculator } from "@/components/levy-calculator"
import { LevyExplainer } from "@/components/levy-explainer"
import { ActionPathway } from "@/components/action-pathway"
import { TeamSection } from "@/components/team-section"
import { CTASection } from "@/components/cta-section"
import { Footer } from "@/components/footer"
import { Navigation } from "@/components/navigation"

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navigation />
      <HeroSection />
      <MissionSection />
      <EquitySection />
      <LevyCalculator />
      <LevyExplainer />
      <ActionPathway />
      <TeamSection />
      <CTASection />
      <Footer />
    </main>
  )
}
