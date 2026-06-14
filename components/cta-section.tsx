import { Mail } from "lucide-react"

export function CTASection() {
  return (
    <section id="contact" className="border-t border-border/50">
      <div className="relative overflow-hidden bg-secondary/50 py-32">
        {/* Background accent */}
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -left-40 -top-40 h-[500px] w-[500px] rounded-full bg-accent/10 blur-[100px]" />
        </div>

        <div className="relative mx-auto max-w-7xl px-6">
          <div className="mx-auto max-w-3xl text-center">
            {/* Headline */}
            <h2 className="text-balance text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
              Contact Us
            </h2>
            <p className="mt-6 text-xl text-muted-foreground lg:text-2xl">
              Ready to discuss your annotation needs? Get in touch with our team.
            </p>

            {/* Email */}
            <div className="mt-12 flex flex-col items-center gap-6">
              <div className="flex h-20 w-20 items-center justify-center rounded-full bg-accent/20">
                <Mail className="h-10 w-10 text-accent" />
              </div>
              <a
                href="mailto:sales@annotrex.com"
                className="text-3xl font-bold text-foreground transition-colors hover:text-accent sm:text-4xl"
              >
                sales@annotrex.com
              </a>
            </div>

            {/* Trust indicator */}
            <p className="mt-10 text-base font-medium text-muted-foreground">
              We typically respond within 24 hours.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
