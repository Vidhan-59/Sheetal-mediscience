import nodemailer from "nodemailer"
import { NextResponse, type NextRequest } from "next/server"
import { Resend } from "resend"
import { z } from "zod"
import { site } from "@/lib/site"

export const runtime = "nodejs"

const text = (max: number) => z.string().trim().max(max).default("")
const schema = z
  .object({
    kind: z.enum(["quote", "api", "general"]),
    /** One product per line. */
    product: text(1500), quantity: text(200), grade: text(200), specification: text(3000), country: text(80),
    documents: z.array(z.string().max(60)).max(10).default([]),
    name: z.string().trim().min(2, "Enter your name").max(120),
    company: text(160),
    email: z.string().trim().email("Enter a valid email address").max(200),
    phone: text(60), message: text(3000),
    /** Hidden field that people never see. Anything in it means a bot. */
    website: z.string().max(500).default(""),
    elapsed: z.number().nonnegative(),
  })
  .superRefine((d, ctx) => {
    const need = (path: string, message: string) => ctx.addIssue({ code: z.ZodIssueCode.custom, path: [path], message })
    if (d.kind === "general") {
      if (d.message.length < 10) need("message", "Tell us what you need, in a sentence or two")
      return
    }
    if (d.product.length < 2) need("product", "Enter the product name or CAS number")
    if (!d.quantity) need("quantity", "Enter the quantity you need")
    if (!d.country) need("country", "Enter the destination country")
    if (d.company.length < 2) need("company", "Enter your company name")
  })

/** Best-effort limit per visitor: each server instance keeps its own count. */
const hits = new Map<string, number[]>()
function tooMany(key: string) {
  const now = Date.now()
  const recent = (hits.get(key) ?? []).filter((t) => now - t < 10 * 60_000)
  recent.push(now)
  if (hits.size > 5000) hits.clear()
  hits.set(key, recent)
  return recent.length > 5
}

/** Blocks other websites from posting to this form through a visitor's browser. */
function sameSite(req: NextRequest) {
  try {
    return new URL(req.headers.get("origin") ?? "").host === req.headers.get("host")
  } catch {
    return false
  }
}

const MAX_BODY = 64 * 1024

function parse(raw: string): unknown {
  try {
    return JSON.parse(raw)
  } catch {
    return null
  }
}

const oneLine = (s: string) => s.replace(/[\r\n]+/g, " ").slice(0, 200)
const safe = (s: string) => s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`)

interface Mail { to: string; replyTo: string; subject: string; text: string; html: string }

/**
 * Uses Resend if its key is set, otherwise SMTP. Returns null when neither is set up.
 * Without CONTACT_FROM, Resend's own test sender is used. That one only delivers to the
 * address of the Resend account, so CONTACT_TO must then be that address.
 */
function mailer(): ((mail: Mail) => Promise<void>) | null {
  const { RESEND_API_KEY, CONTACT_FROM, SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS } = process.env
  if (RESEND_API_KEY) {
    const resend = new Resend(RESEND_API_KEY)
    return async (mail) => {
      const { error } = await resend.emails.send({ from: `${site.name} <${CONTACT_FROM || "onboarding@resend.dev"}>`, ...mail })
      if (error) throw new Error(error.message)
    }
  }
  if (SMTP_HOST && SMTP_USER && SMTP_PASS) {
    const port = Number(SMTP_PORT || 465)
    const transport = nodemailer.createTransport({ host: SMTP_HOST, port, secure: port === 465, auth: { user: SMTP_USER, pass: SMTP_PASS } })
    return async (mail) => { await transport.sendMail({ from: `${site.name} <${CONTACT_FROM || SMTP_USER}>`, ...mail }) }
  }
  return null
}

/** A plain table that reads well in every mail program. */
const page = (title: string, rows: string[][]) => `<div style="font-family:Arial,Helvetica,sans-serif;color:#17344c;max-width:640px">
<h1 style="font-size:20px;color:#0c2b45;margin:0 0 16px">${safe(title)}</h1>
<table style="border-collapse:collapse;width:100%">${rows.map(([k, v]) => `<tr><td style="padding:10px 16px 10px 0;border-top:1px solid #d5e1e9;vertical-align:top;white-space:nowrap;font-weight:bold">${safe(k)}</td><td style="padding:10px 0;border-top:1px solid #d5e1e9;vertical-align:top">${safe(v).replace(/\n/g, "<br>")}</td></tr>`).join("")}</table>
<p style="color:#4c6276;font-size:14px;margin:20px 0 0">Reply to this email to answer the buyer directly.</p></div>`

export async function POST(req: NextRequest) {
  if (!sameSite(req)) return NextResponse.json({ error: "Invalid request origin." }, { status: 403 })
  const ip = (req.headers.get("x-forwarded-for")?.split(",")[0] ?? "unknown").trim()
  if (tooMany(ip)) return NextResponse.json({ error: "Too many enquiries. Please try again in a few minutes." }, { status: 429 })

  const raw = await req.text()
  if (raw.length > MAX_BODY) return NextResponse.json({ error: "The enquiry is too long." }, { status: 413 })
  const parsed = schema.safeParse(parse(raw))
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {}
    for (const i of parsed.error.issues) fieldErrors[String(i.path[0] ?? "form")] ??= i.message
    return NextResponse.json({ error: "Please check the form.", fieldErrors }, { status: 400 })
  }
  const d = parsed.data
  const message = "Thank you. We will reply by email."
  // Bots get the normal answer, so they learn nothing. Nothing is sent.
  if (d.website || d.elapsed < 2000) return NextResponse.json({ message })

  const reference = `SM-${new Date().toISOString().slice(2, 10).replace(/-/g, "")}-${crypto.randomUUID().slice(0, 4).toUpperCase()}`
  const label = { quote: "Quote request", api: "API enquiry", general: "Message" }[d.kind]
  const products = d.product.split("\n").map((s) => s.trim()).filter(Boolean)
  const about = products.length > 1 ? `${products[0]} and ${products.length - 1} more` : products[0] || d.name
  const rows = [["Reference", reference], [products.length > 1 ? "Products" : "Product", products.join("\n")], ["Quantity", d.quantity], ["Required grade", d.grade], ["Limits and details", d.specification], ["Destination", d.country], ["Documents", d.documents.join(", ")], ["Name", d.name], ["Company", d.company], ["Email", d.email], ["Phone", d.phone], ["Message", d.message]].filter(([, v]) => v)

  const send = mailer()
  if (!send) {
    console.error(`[enquiry] ${reference} not sent: no email service is set up. See .env.example.`)
    return NextResponse.json({ error: "Email is not set up." }, { status: 503 })
  }
  try {
    await send({
      to: process.env.CONTACT_TO || site.email,
      replyTo: oneLine(d.email),
      subject: oneLine(`${label} ${reference}: ${about}`),
      text: `${rows.map(([k, v]) => `${k}: ${v.replace(/\n/g, "\n  ")}`).join("\n")}\n\nReply to this email to answer the buyer directly.`,
      html: page(`${label} ${reference}`, rows),
    })
  } catch (error) {
    console.error(`[enquiry] ${reference} failed to send:`, error instanceof Error ? error.message : error)
    return NextResponse.json({ error: "The enquiry could not be sent." }, { status: 502 })
  }
  return NextResponse.json({ message, reference })
}
