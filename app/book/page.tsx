"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { ArrowLeft, CheckCircle2, Upload, X, Loader2 } from "lucide-react"
import Link from "next/link"

const dataCategories = [
  { value: "medical-images", label: "Medical Images (X-rays, Ultrasounds, MRIs, CT Scans)" },
  { value: "general-images", label: "General Images & Video" },
  { value: "text", label: "Text & NLP Data" },
  { value: "audio", label: "Audio & Speech" },
  { value: "ecommerce", label: "E-Commerce Data" },
  { value: "other", label: "Other" },
]

const jobCategories = [
  { value: "data-annotation", label: "Data Annotation & Labeling" },
  { value: "dataset-curation", label: "Dataset Curation & Cleaning" },
  { value: "quality-assurance", label: "Quality Assurance & Validation" },
  { value: "data-augmentation", label: "Data Augmentation" },
  { value: "custom", label: "Custom Project" },
]

export default function BookPage() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [files, setFiles] = useState<File[]>([])
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    dataCategory: "",
    jobCategory: "",
    description: "",
    timeline: "",
    budget: "",
  })

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const newFiles = Array.from(e.target.files)
      setFiles((prev) => [...prev, ...newFiles])
    }
  }

  const removeFile = (index: number) => {
    setFiles((prev) => prev.filter((_, i) => i !== index))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      const submitData = new FormData()
      submitData.append("name", formData.name)
      submitData.append("email", formData.email)
      submitData.append("dataCategory", formData.dataCategory)
      submitData.append("jobCategory", formData.jobCategory)
      submitData.append("description", formData.description)
      submitData.append("timeline", formData.timeline)
      submitData.append("budget", formData.budget)
      
      files.forEach((file) => {
        submitData.append("files", file)
      })

      const response = await fetch("/api/book", {
        method: "POST",
        body: submitData,
      })

      if (!response.ok) {
        throw new Error("Submission failed")
      }

      setIsSubmitted(true)
    } catch (error) {
      console.error("Error submitting form:", error)
      alert("There was an error submitting your request. Please try again.")
    } finally {
      setIsSubmitting(false)
    }
  }

  if (isSubmitted) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-background px-6">
        <div className="mx-auto max-w-2xl text-center">
          <div className="mx-auto mb-8 flex h-32 w-32 items-center justify-center rounded-full bg-green-500/10">
            <CheckCircle2 className="h-16 w-16 text-green-500" />
          </div>
          <h1 className="text-5xl font-bold text-foreground">Request Submitted</h1>
          <p className="mt-6 text-xl leading-relaxed text-muted-foreground">
            Thank you for your interest in Annotrex. We have received your project request and will get back to you within 24 hours at the email address you provided.
          </p>
          <Button asChild size="lg" className="mt-12 px-8 py-6 text-xl">
            <Link href="/">
              <ArrowLeft className="mr-3 h-5 w-5" />
              Back to Home
            </Link>
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-6">
          <Link href="/" className="text-3xl font-bold text-foreground">
            Annotrex
          </Link>
          <Button asChild variant="ghost" size="lg" className="text-lg">
            <Link href="/">
              <ArrowLeft className="mr-2 h-5 w-5" />
              Back
            </Link>
          </Button>
        </div>
      </header>

      {/* Form */}
      <main className="mx-auto max-w-3xl px-6 py-16">
        <div className="mb-12">
          <h1 className="text-5xl font-bold text-foreground">Book a Project</h1>
          <p className="mt-4 text-xl text-muted-foreground">
            Tell us about your data annotation needs and we&apos;ll get back to you within 24 hours.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-12">
          {/* Contact Information */}
          <div className="space-y-6">
            <h2 className="text-2xl font-semibold text-foreground">Contact Information</h2>
            <div className="grid gap-6 sm:grid-cols-2">
              <div className="space-y-3">
                <Label htmlFor="name" className="text-lg">Name / Company</Label>
                <Input
                  id="name"
                  className="h-14 text-lg"
                  placeholder="Your name or company"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                />
              </div>
              <div className="space-y-3">
                <Label htmlFor="email" className="text-lg">Email Address</Label>
                <Input
                  id="email"
                  type="email"
                  className="h-14 text-lg"
                  placeholder="you@company.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  required
                />
              </div>
            </div>
          </div>

          {/* Project Details */}
          <div className="space-y-6">
            <h2 className="text-2xl font-semibold text-foreground">Project Details</h2>
            
            <div className="grid gap-6 sm:grid-cols-2">
              <div className="space-y-3">
                <Label htmlFor="dataCategory" className="text-lg">Category of Data</Label>
                <Select
                  value={formData.dataCategory}
                  onValueChange={(value) => setFormData({ ...formData, dataCategory: value })}
                  required
                >
                  <SelectTrigger id="dataCategory" className="h-14 text-lg">
                    <SelectValue placeholder="Select data type" />
                  </SelectTrigger>
                  <SelectContent>
                    {dataCategories.map((category) => (
                      <SelectItem key={category.value} value={category.value} className="text-lg">
                        {category.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-3">
                <Label htmlFor="jobCategory" className="text-lg">Category of Job</Label>
                <Select
                  value={formData.jobCategory}
                  onValueChange={(value) => setFormData({ ...formData, jobCategory: value })}
                  required
                >
                  <SelectTrigger id="jobCategory" className="h-14 text-lg">
                    <SelectValue placeholder="Select job type" />
                  </SelectTrigger>
                  <SelectContent>
                    {jobCategories.map((category) => (
                      <SelectItem key={category.value} value={category.value} className="text-lg">
                        {category.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-3">
              <Label htmlFor="description" className="text-lg">Project Description</Label>
              <Textarea
                id="description"
                className="text-lg p-4"
                placeholder="Briefly describe your data annotation needs, including volume, specific requirements, and any relevant details..."
                rows={6}
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                required
              />
            </div>

            <div className="space-y-3">
              <Label htmlFor="timeline" className="text-lg">Timeline / Urgency</Label>
              <Input
                id="timeline"
                className="h-14 text-lg"
                placeholder="e.g., 2 weeks, 1 month, ASAP"
                value={formData.timeline}
                onChange={(e) => setFormData({ ...formData, timeline: e.target.value })}
                required
              />
            </div>

            <div className="space-y-3">
              <Label htmlFor="budget" className="text-lg">Budget ($/hour)</Label>
              <Input
                id="budget"
                type="number"
                min="0"
                step="0.01"
                className="h-14 text-lg"
                placeholder="e.g., 25"
                value={formData.budget}
                onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                required
              />
              <p className="text-sm text-muted-foreground mt-1">
                Enter the amount in USD you are willing to pay per hour
              </p>
            </div>
          </div>

          {/* File Upload */}
          <div className="space-y-4">
            <h2 className="text-2xl font-semibold text-foreground">Sample Files (Optional)</h2>
            <p className="text-lg text-muted-foreground">
              Upload sample files to help us better understand your project requirements.
            </p>
            
            <div className="rounded-lg border-2 border-dashed border-border p-10 text-center transition-colors hover:border-muted-foreground/50">
              <input
                type="file"
                id="files"
                multiple
                onChange={handleFileChange}
                className="hidden"
              />
              <label htmlFor="files" className="cursor-pointer">
                <Upload className="mx-auto h-16 w-16 text-muted-foreground" />
                <p className="mt-4 text-xl text-muted-foreground">
                  Click to upload or drag and drop
                </p>
                <p className="mt-2 text-base text-muted-foreground/70">
                  Images, documents, or any relevant files
                </p>
              </label>
            </div>

            {files.length > 0 && (
              <ul className="space-y-3">
                {files.map((file, index) => (
                  <li
                    key={index}
                    className="flex items-center justify-between rounded-md bg-secondary px-6 py-4"
                  >
                    <span className="truncate text-lg text-foreground">{file.name}</span>
                    <button
                      type="button"
                      onClick={() => removeFile(index)}
                      className="ml-4 text-muted-foreground hover:text-foreground"
                    >
                      <X className="h-6 w-6" />
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* Submit */}
          <Button
            type="submit"
            size="lg"
            className="w-full py-8 text-2xl font-semibold mt-4"
            disabled={isSubmitting}
          >
            {isSubmitting ? (
              <>
                <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                Submitting...
              </>
            ) : (
              "Submit Request"
            )}
          </Button>
        </form>
      </main>
    </div>
  )
}
