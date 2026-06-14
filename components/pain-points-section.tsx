import { Clock, Users, Zap } from "lucide-react"

const painPoints = [
  {
    icon: Clock,
    label: "80% of ML Time Lost",
    title: "The Bottleneck",
    description:
      "Data cleaning and labeling stalls production deployment. Your engineers spend more time wrangling data than building models.",
  },
  {
    icon: Users,
    label: "In-House Management Fatigue",
    title: "The Overhead",
    description:
      "The nightmare of hiring, training, and QAing temporary annotators drains your team's energy and focus from core ML work.",
  },
  {
    icon: Zap,
    label: "Pure Focus",
    title: "The annotrex Escape",
    description:
      "Offload to annotrex and give engineers their time back with zero management overhead. Just clean, ready-to-train data.",
  },
]

export function PainPointsSection() {
  return (
    <section className="border-t border-border/50 py-32">
      <div className="mx-auto max-w-7xl px-6">
        {/* Section Header */}
        <div className="mb-20 text-center">
          <h2 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
            Why Annotrex?
          </h2>
          <p className="mt-6 text-xl text-muted-foreground lg:text-2xl">
            We solve the data bottleneck so you can focus on what matters
          </p>
        </div>

        {/* Three Columns */}
        <div className="grid gap-12 md:grid-cols-3">
          {painPoints.map((point, index) => (
            <div
              key={point.title}
              className="group relative rounded-2xl border border-border bg-card p-10 transition-all hover:border-muted-foreground/30 shadow-sm hover:shadow-md"
            >
              {/* Icon */}
              <div className="mb-8 flex h-16 w-16 items-center justify-center rounded-xl bg-secondary">
                <point.icon className="h-8 w-8 text-foreground" />
              </div>

              {/* Label */}
              <p className="mb-3 text-base font-medium text-accent">
                {point.label}
              </p>

              {/* Title */}
              <h3 className="mb-4 text-2xl font-bold text-foreground">
                {point.title}
              </h3>

              {/* Description */}
              <p className="text-lg leading-relaxed text-muted-foreground">
                {point.description}
              </p>

              {/* Number indicator */}
              <div className="absolute right-8 top-8 text-7xl font-bold text-border/50">
                {index + 1}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
