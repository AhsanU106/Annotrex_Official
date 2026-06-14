"use client"

import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

const partnerLogos = [
  "CITY Lab",
  "CSALT Lab",
  "CHASE Lab",
  "TPI Lab",
  "Embedded Lab",
  "BAP Lab",
]

export function HeroSection() {
  return (
    <section className="relative min-h-[70vh] overflow-hidden pt-28 pb-16">
      {/* Abstract Background */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {/* Gradient orb */}
        <div className="absolute -right-40 -top-40 h-[600px] w-[600px] rounded-full bg-accent/30 blur-[120px]" />
        {/* Grid pattern */}
        <div 
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `linear-gradient(to right, currentColor 1px, transparent 1px),
                            linear-gradient(to bottom, currentColor 1px, transparent 1px)`,
            backgroundSize: '60px 60px'
          }}
        />
      </div>

      <div className="relative mx-auto max-w-7xl px-6 py-8.lg:py-12">
        <div className="mx-auto max-w-5xl text-center flex flex-col items-center">
          {/* Company Logo */}
          <div className="mb-12 flex w-full justify-center px-4">
            <img 
              src="/images/annotrex-logo.png" 
              alt="Annotrex Logo" 
              className="h-auto w-full max-w-lg object-contain sm:max-w-2xl md:max-w-3xl lg:max-w-4xl drop-shadow-sm"
            />
          </div>

          {/* Main Headline */}
          <h1 className="text-balance text-6xl font-bold tracking-tight text-foreground sm:text-7xl lg:text-8xl leading-tight">
            Stop Wrangling Data.
            <br />
            <span className="text-muted-foreground">Start Training Models.</span>
          </h1>

          {/* Sub-headline */}
          <p className="mx-auto mt-8 max-w-3xl text-pretty text-xl leading-relaxed text-muted-foreground lg:text-2xl">
            We handle the exhausting, time-consuming process of data labeling so your team gets pixel-perfect, deployment-ready datasets. High-quality human-in-the-loop annotation, built to scale.
          </p>

          {/* CTA */}
          <div className="mt-12 flex w-full justify-center">
            <Button asChild className="bg-primary text-primary-foreground hover:bg-primary/90 h-auto w-full max-w-[450px] py-6 text-2xl font-bold rounded-lg shrink-0">
              <a href="/book" className="flex items-center justify-center">
                Book a Project
                <ArrowRight className="ml-3 h-7 w-7" />
              </a>
            </Button>
          </div>
        </div>

        {/* Social Proof Strip */}
        <div className="mt-24 border-t border-border/50 pt-12 text-center">
          <p className="mb-8 text-sm font-semibold uppercase tracking-widest text-muted-foreground">
            Trusted by AI teams at
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-12 gap-y-8">
            {partnerLogos.map((logo) => (
              <div
                key={logo}
                className="text-2xl font-bold text-muted-foreground/50 transition-colors hover:text-muted-foreground"
              >
                {logo}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
