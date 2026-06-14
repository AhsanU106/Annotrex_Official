import { CheckCircle2, Lock, Shield, BadgeCheck } from "lucide-react"

const qualityPoints = [
  "Dual-pass annotation and review process",
  "Senior QA reviewer on every project",
  "Targeting >98% consensus accuracy",
  "Eliminates noisy labels from your datasets",
]

const securityPoints = [
  "Strict NDA compliance for all projects",
  "Secure data handling pipelines",
  "Isolated cloud storage access",
  "Full protection of proprietary IP",
]

export function QualitySection() {
  return (
    <section id="quality" className="border-t border-border/50 py-32">
      <div className="mx-auto max-w-7xl px-6">
        {/* Section Header */}
        <div className="mb-20 text-center">
          <h2 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
            Quality Assurance & Security
          </h2>
          <p className="mt-6 text-xl text-muted-foreground lg:text-2xl">
            Enterprise-grade processes built on trust and precision
          </p>
        </div>

        {/* Two Columns */}
        <div className="grid gap-12 lg:grid-cols-2">
          {/* Quality Column */}
          <div className="rounded-2xl border border-border bg-card p-10">
            <div className="mb-8 flex items-center gap-6">
              <div className="flex h-16 w-16 items-center justify-center rounded-xl bg-secondary">
                <BadgeCheck className="h-8 w-8 text-foreground" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-foreground">
                  Dual-Pass QA Architecture
                </h3>
                <p className="mt-1 text-base text-muted-foreground">
                  Every dataset goes through rigorous review
                </p>
              </div>
            </div>

            <ul className="space-y-6">
              {qualityPoints.map((point) => (
                <li key={point} className="flex items-start gap-4">
                  <CheckCircle2 className="mt-1 h-6 w-6 shrink-0 text-accent flex-none" />
                  <span className="text-lg leading-relaxed text-muted-foreground">
                    {point}
                  </span>
                </li>
              ))}
            </ul>

            {/* Stat */}
            <div className="mt-12 rounded-xl bg-secondary/50 p-6">
              <p className="text-5xl font-bold text-foreground">{">"}98%</p>
              <p className="mt-2 text-base text-muted-foreground">
                Consensus accuracy across all projects
              </p>
            </div>
          </div>

          {/* Security Column */}
          <div className="rounded-2xl border border-border bg-card p-10">
            <div className="mb-8 flex items-center gap-6">
              <div className="flex h-16 w-16 items-center justify-center rounded-xl bg-secondary">
                <Shield className="h-8 w-8 text-foreground" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-foreground">
                  Enterprise-Grade Data Security
                </h3>
                <p className="mt-1 text-base text-muted-foreground">
                  Your IP is protected at every step
                </p>
              </div>
            </div>

            <ul className="space-y-6">
              {securityPoints.map((point) => (
                <li key={point} className="flex items-start gap-4">
                  <Lock className="mt-1 h-6 w-6 shrink-0 text-accent flex-none" />
                  <span className="text-lg leading-relaxed text-muted-foreground">
                    {point}
                  </span>
                </li>
              ))}
            </ul>

            {/* Compliance badges */}
            <div className="mt-12 flex flex-wrap gap-4">
              {["SOC 2", "GDPR", "NDA"].map((badge) => (
                <div
                  key={badge}
                  className="rounded-full border border-border bg-secondary px-6 py-2 text-base font-medium text-foreground"
                >
                  {badge}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
