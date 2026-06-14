import { Header } from "@/components/header"
import { HeroSection } from "@/components/hero-section"
import { PainPointsSection } from "@/components/pain-points-section"
import { ServicesSection } from "@/components/services-section"
import { HowItWorksSection } from "@/components/how-it-works-section"
import { QualitySection } from "@/components/quality-section"
import { CTASection } from "@/components/cta-section"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <HeroSection />
        <PainPointsSection />
        <ServicesSection />
        <HowItWorksSection />
        <QualitySection />
        <CTASection />
      </main>
      <Footer />
    </>
  )
}
