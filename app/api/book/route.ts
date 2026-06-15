import { NextRequest, NextResponse } from "next/server"
import { Resend } from "resend"

const resendApiKey = process.env.RESEND_API_KEY

if (!resendApiKey) {
  throw new Error("Missing RESEND_API_KEY")
}

const resend = new Resend(resendApiKey)

const dataCategoryLabels: Record<string, string> = {
  "medical-images": "Medical Images (X-rays, Ultrasounds, MRIs, CT Scans)",
  "general-images": "General Images & Video",
  "text": "Text & NLP Data",
  "audio": "Audio & Speech",
  "ecommerce": "E-Commerce Data",
  "other": "Other",
}

const jobCategoryLabels: Record<string, string> = {
  "data-annotation": "Data Annotation & Labeling",
  "dataset-curation": "Dataset Curation & Cleaning",
  "quality-assurance": "Quality Assurance & Validation",
  "data-augmentation": "Data Augmentation",
  "custom": "Custom Project",
}

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData()

    const name = formData.get("name") as string
    const email = formData.get("email") as string
    const dataCategory = formData.get("dataCategory") as string
    const jobCategory = formData.get("jobCategory") as string
    const description = formData.get("description") as string
    const timeline = formData.get("timeline") as string
    const budget = formData.get("budget") as string
    const files = formData.getAll("files") as File[]

    console.log("[v0] Form data received:", { name, email, dataCategory, jobCategory, timeline, budget })
    console.log("[v0] RESEND_API_KEY exists:", !!resendApiKey)

    // Convert files to attachments for email
    const attachments: { filename: string; content: Buffer }[] = []

    for (const file of files) {
      if (file.size > 0) {
        const arrayBuffer = await file.arrayBuffer()
        attachments.push({
          filename: file.name,
          content: Buffer.from(arrayBuffer),
        })
      }
    }

    // Format attachments info for email body
    const fileSection = attachments.length > 0
      ? `
SAMPLE FILES ATTACHED:
${attachments.map((f) => `- ${f.filename}`).join("\n")}
`
      : "No sample files attached."

    console.log("[v0] Sending email with attachments:", attachments.length)

    const emailContent = `
NEW PROJECT REQUEST
==================

CONTACT INFORMATION
-------------------
Name / Company: ${name}
Email: ${email}

PROJECT DETAILS
---------------
Category of Data: ${dataCategoryLabels[dataCategory] || dataCategory}
Category of Job: ${jobCategoryLabels[jobCategory] || jobCategory}

Project Description:
${description}

Timeline / Urgency: ${timeline}

Budget: $${budget}/hour

${fileSection}

---
This request was submitted via the annotrex website booking form.
      `.trim();

    // Send email to the sales team
    const { data: salesData, error: salesError } = await resend.emails.send({
      from: "annotrex <noreply@annotrex.com>",
      to: "sales@annotrex.com",
      replyTo: email,
      subject: `New Project Request from ${name}`,
      text: emailContent,
      attachments: attachments.length > 0 ? attachments : undefined,
    })

    if (salesError) {
      console.error("[v0] Resend error (sales email):", salesError)
      return NextResponse.json({ error: "Failed to send email to sales", details: salesError }, { status: 500 })
    }

    // Send confirmation email to the user with the same format/attachments
    const { data: customerData, error: customerError } = await resend.emails.send({
      from: "annotrex <noreply@annotrex.com>",
      to: email,
      subject: `Confirmation: We've received your Project Request`,
      text: emailContent,
      attachments: attachments.length > 0 ? attachments : undefined,
    })

    if (customerError) {
      console.error("[v0] Resend error (customer email):", customerError)
      return NextResponse.json({ error: "Failed to send confirmation email", details: customerError }, { status: 500 })
    }

    console.log("[v0] Emails sent successfully. Sales:", salesData, "Customer:", customerData)

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("Booking submission error:", error)
    return NextResponse.json({ error: "Submission failed" }, { status: 500 })
  }
}
