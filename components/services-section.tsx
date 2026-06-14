"use client"

import { 
  Eye, 
  FileText, 
  Mic, 
  ShoppingCart, 
  Shield, 
  Heart,
  Activity
} from "lucide-react"

const services = [
  {
    icon: Eye,
    title: "Image & Video Annotation for Robotics & CV",
    focus: "Bounding boxes, semantic segmentation, polyline tracking, and 3D point cloud cuboids.",
    useCase: "Autonomous navigation, robotic gripping, edge-CV tracking, and drone telemetry.",
  },
  {
    icon: FileText,
    title: "Textual Annotation for NLP",
    focus: "Named Entity Recognition (NER), text classification, part-of-speech tagging, and coreference resolution.",
    useCase: "LLM fine-tuning, domain-specific chatbots, and automated document parsing.",
  },
  {
    icon: Mic,
    title: "Audio Transcription & Intent Tagging",
    focus: "Converting speech to text, identifying speaker diarization, and tagging acoustic environments.",
    useCase: "Voice assistants, customer service call routing, and audio keyword spotting.",
  },
  {
    icon: ShoppingCart,
    title: "E-Commerce Product Categorization",
    focus: "Attribute tagging, catalog mapping, search relevance verification, and image-to-description matching.",
    useCase: "Optimizing recommendation engines and cleaning marketplace inventory pipelines.",
  },
  {
    icon: Shield,
    title: "Content Moderation & Safety Labeling",
    focus: "Flagging policy violations, identifying toxic text, and categorizing sensitive or unsafe content.",
    useCase: "Social platforms, community forums, and safeguarding generative AI outputs.",
  },
  {
    icon: Heart,
    title: "Sentiment & Emotion Analysis",
    focus: "Labeling text, reviews, or social media on multi-axis sentiment scales.",
    useCase: "Brand monitoring tools, market research pipelines, and public opinion tracking.",
  },
  {
    icon: Activity,
    title: "Medical Imaging & Biosignal Annotation",
    focus: "Annotating X-rays, CT scans, ultrasounds, MRIs, and time-series biosignals like ECG waveforms.",
    useCase: "Diagnostic AI models, radiology assistants, cardiac monitoring systems, and clinical decision support tools.",
  },
]

export function ServicesSection() {
  return (
    <section id="services" className="border-t border-border/50 py-32">
      <div className="mx-auto max-w-7xl px-6">
        {/* Section Header */}
        <div className="mb-20 text-center">
          <h2 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
            Core Services & Niches
          </h2>
          <p className="mt-6 text-xl text-muted-foreground lg:text-2xl">
            Specialized annotation services tailored to your AI workflow
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <div
              key={service.title}
              className="group relative overflow-hidden rounded-2xl border border-border bg-card p-8 transition-all hover:border-accent/50 hover:shadow-xl hover:shadow-accent/5"
            >
              {/* Icon */}
              <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-secondary transition-colors group-hover:bg-accent/20">
                <service.icon className="h-7 w-7 text-foreground transition-colors group-hover:text-accent" />
              </div>

              {/* Title */}
              <h3 className="mb-4 text-xl font-bold text-foreground">
                {service.title}
              </h3>

              {/* Focus */}
              <div className="mb-4">
                <p className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
                  Focus
                </p>
                <p className="mt-2 text-base leading-relaxed text-muted-foreground">
                  {service.focus}
                </p>
              </div>

              {/* Use Case */}
              <div>
                <p className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
                  Use Case
                </p>
                <p className="mt-2 text-base leading-relaxed text-muted-foreground">
                  {service.useCase}
                </p>
              </div>

              {/* Hover accent border */}
              <div className="absolute bottom-0 left-0 h-1.5 w-0 bg-accent transition-all duration-300 group-hover:w-full" />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
