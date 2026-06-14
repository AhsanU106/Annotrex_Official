import { FileCode, FlaskConical, Users2, Package } from "lucide-react"

const steps = [
  {
    icon: FileCode,
    step: "01",
    title: "Scope & Guidelines",
    description:
      "Share your raw data, edge cases, and specific labeling rules. Or let our solution architects design the guidelines for you.",
  },
  {
    icon: FlaskConical,
    step: "02",
    title: "Pilot Batch",
    description:
      "We label a small sample to align perfectly with your model's target metrics and benchmark accuracy.",
  },
  {
    icon: Users2,
    step: "03",
    title: "Scaling & Human-in-the-Loop",
    description:
      "Our trained annotation teams execute the project with multi-tier internal QA workflows at scale.",
  },
  {
    icon: Package,
    step: "04",
    title: "Clean Delivery",
    description:
      "Receive your structured, pristine datasets in your preferred format (JSON, COCO, YOLO, CSV, etc.), completely ready for training.",
  },
]

export function HowItWorksSection() {
  return (
    <section id="how-it-works" className="border-t border-border/50 py-32">
      <div className="mx-auto max-w-7xl px-6">
        {/* Section Header */}
        <div className="mb-20 text-center">
          <h2 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
            How It Works
          </h2>
          <p className="mt-6 text-xl text-muted-foreground lg:text-2xl">
            A frictionless pipeline from raw data to deployment-ready datasets
          </p>
        </div>

        {/* Timeline */}
        <div className="relative mt-12">
          {/* Connection Line (Desktop) */}
          <div className="absolute left-0 right-0 top-20 hidden h-px bg-border lg:block" />

          {/* Steps */}
          <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, index) => (
              <div key={step.step} className="relative">
                {/* Step Number Badge */}
                <div className="relative z-10 mb-8 flex items-start gap-4 lg:flex-col lg:items-center lg:text-center">
                  <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full border border-border bg-card text-lg font-bold text-foreground lg:h-20 lg:w-20">
                    {step.step}
                  </div>
                  
                  {/* Mobile connector */}
                  {index < steps.length - 1 && (
                    <div className="absolute bottom-0 left-8 top-16 w-px bg-border sm:hidden" />
                  )}
                </div>

                {/* Content */}
                <div className="pl-20 sm:pl-0 lg:text-center">
                  {/* Icon */}
                  <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-secondary lg:mx-auto">
                    <step.icon className="h-7 w-7 text-foreground" />
                  </div>

                  {/* Title */}
                  <h3 className="mb-4 text-xl font-bold text-foreground">
                    {step.title}
                  </h3>

                  {/* Description */}
                  <p className="text-base leading-relaxed text-muted-foreground">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
