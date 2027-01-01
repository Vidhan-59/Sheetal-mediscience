"use client"

import { useEffect, useRef, useState } from "react"
import { site, whatsappLink } from "@/lib/site"

type Kind = "quote" | "api" | "general"
type Result = { ok: boolean; message: string; reference?: string } | null

const documents = ["COA", "SDS", "Method of analysis", "Certificate of origin"]

export function QuoteForm({ kind, product = "" }: { kind: Kind; product?: string }) {
  const [sending, setSending] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [result, setResult] = useState<Result>(null)
  const [fallback, setFallback] = useState("")
  const started = useRef(0)
  const form = useRef<HTMLFormElement>(null)
  const notice = useRef<HTMLDivElement>(null)
  const full = kind !== "general"

  useEffect(() => { started.current = Date.now() }, [])
  useEffect(() => { if (result) notice.current?.focus() }, [result])

  function fail(next: Record<string, string>) {
    setErrors(next)
    const first = Object.keys(next)[0]
    requestAnimationFrame(() => (form.current?.elements.namedItem(first) as HTMLElement | null)?.focus())
  }

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const fd = new FormData(e.currentTarget)
    const v = (k: string) => String(fd.get(k) ?? "").trim()
    const next: Record<string, string> = {}
    if (full && v("product").length < 2) next.product = "Enter the product name or CAS number"
    if (full && !v("quantity")) next.quantity = "Enter the quantity you need"
    if (full && !v("country")) next.country = "Enter the destination country"
    if (v("name").length < 2) next.name = "Enter your name"
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v("email"))) next.email = "Enter a valid email address"
    if (!full && v("message").length < 10) next.message = "Tell us what you need, in a sentence or two"
    if (Object.keys(next).length) return fail(next)

    const body = {
      kind, product: v("product"), quantity: v("quantity"), specification: v("specification"), country: v("country"),
      documents: fd.getAll("documents").map(String), name: v("name"), company: v("company"), email: v("email"), phone: v("phone"),
      message: v("message"), website: v("website"), elapsed: Date.now() - started.current,
    }
    setErrors({})
    setResult(null)
    setSending(true)
    try {
      const res = await fetch("/api/enquiry", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) })
      const data = await res.json()
      if (res.status === 400 && data.fieldErrors) return fail(data.fieldErrors)
      if (!res.ok) throw new Error(data.error)
      setResult({ ok: true, message: data.message, reference: data.reference })
    } catch {
      // Keep everything the buyer typed and hand it to WhatsApp, so the enquiry is not lost.
      setFallback(
        [`Enquiry for ${site.name}`, ["Product", body.product], ["Quantity", body.quantity], ["Specification", body.specification], ["Destination", body.country], ["Documents", body.documents.join(", ")], ["Name", body.name], ["Company", body.company], ["Email", body.email], ["Phone", body.phone], ["Message", body.message]]
          .filter((r) => typeof r === "string" || r[1]).map((r) => (typeof r === "string" ? r : r.join(": "))).join("\n"),
      )
      setResult({ ok: false, message: "We could not send your enquiry from this form. Your details are still here." })
    } finally {
      setSending(false)
    }
  }

  if (result?.ok)
    return (
      <div ref={notice} tabIndex={-1} role="status" className="rounded-box border-2 border-green p-8">
        <h2 className="h2 !text-[1.75rem]">Enquiry sent</h2>
        <p className="mt-3">{result.message}</p>
        {result.reference && <p className="mt-3">Your reference: <strong className="num">{result.reference}</strong></p>}
        <button type="button" className="btn btn-line mt-6" onClick={() => { started.current = Date.now(); setResult(null) }}>Send another enquiry</button>
      </div>
    )

  const field = (name: string, label: string, props: React.InputHTMLAttributes<HTMLInputElement> & { hint?: string } = {}) => {
    const { hint, required, ...rest } = props
    return (
      <div>
        <label htmlFor={name} className="mb-1.5 block font-semibold text-navy">{label}{required && <span className="font-medium text-slate"> (required)</span>}</label>
        {hint && <p id={`${name}-hint`} className="mb-2 text-[.9375rem] text-slate">{hint}</p>}
        <input id={name} name={name} className="input" aria-required={required} aria-invalid={Boolean(errors[name])} aria-describedby={[hint && `${name}-hint`, errors[name] && `${name}-error`].filter(Boolean).join(" ") || undefined} {...rest} />
        {errors[name] && <p id={`${name}-error`} className="mt-1.5 font-semibold text-danger">{errors[name]}</p>}
      </div>
    )
  }
  const area = (name: string, label: string, rows: number, required = false, hint = "") => (
    <div>
      <label htmlFor={name} className="mb-1.5 block font-semibold text-navy">{label}{required && <span className="font-medium text-slate"> (required)</span>}</label>
      {hint && <p id={`${name}-hint`} className="mb-2 text-[.9375rem] text-slate">{hint}</p>}
      <textarea id={name} name={name} rows={rows} maxLength={3000} className="input" aria-required={required} aria-invalid={Boolean(errors[name])} aria-describedby={[hint && `${name}-hint`, errors[name] && `${name}-error`].filter(Boolean).join(" ") || undefined} />
      {errors[name] && <p id={`${name}-error`} className="mt-1.5 font-semibold text-danger">{errors[name]}</p>}
    </div>
  )

  return (
    <form ref={form} onSubmit={submit} noValidate className="space-y-12">
      {full && (
        <fieldset className="space-y-6">
          <legend className="h3 mb-6">What you need</legend>
          {field("product", kind === "api" ? "API name or CAS number" : "Product name or CAS number", { required: true, defaultValue: product, maxLength: 200, hint: kind === "api" ? "Include the salt or hydrate form." : undefined })}
          <div className="grid gap-6 sm:grid-cols-2">
            {field("quantity", "Quantity", { required: true, maxLength: 120, placeholder: "For example, 25 kg trial" })}
            {field("country", "Destination country", { required: true, maxLength: 80, autoComplete: "country-name" })}
          </div>
          {area("specification", "Specification", 3, false, kind === "api" ? "Pharmacopoeia (IP, BP, USP or Ph. Eur.), particle size or other limits." : "Assay, impurity limits or the standard you work to.")}
          <fieldset>
            <legend className="mb-2 font-semibold text-navy">Documents needed</legend>
            <div className="flex flex-wrap gap-x-7 gap-y-1">
              {documents.map((d) => (
                <label key={d} className="flex min-h-11 cursor-pointer items-center gap-2.5"><input type="checkbox" name="documents" value={d} className="size-5 accent-blue" />{d}</label>
              ))}
            </div>
          </fieldset>
        </fieldset>
      )}
      <fieldset className="space-y-6">
        <legend className={full ? "h3 mb-6" : "sr-only"}>Your details</legend>
        <div className="grid gap-6 sm:grid-cols-2">
          {field("name", "Name", { required: true, maxLength: 120, autoComplete: "name" })}
          {field("company", "Company", { maxLength: 160, autoComplete: "organization" })}
          {field("email", "Email", { required: true, type: "email", maxLength: 200, autoComplete: "email" })}
          {field("phone", "Phone or WhatsApp", { type: "tel", maxLength: 60, autoComplete: "tel", placeholder: "With country code" })}
        </div>
        {area("message", full ? "Anything else" : "Message", full ? 3 : 5, !full)}
      </fieldset>
      <div aria-hidden className="absolute -left-[9999px]"><label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
      {result && !result.ok && (
        <div ref={notice} tabIndex={-1} role="alert" className="rounded-box border-2 border-danger p-6">
          <p className="font-bold text-danger">{result.message}</p>
          <p className="mt-2">Send them on WhatsApp instead, or email <a className="link" href={`mailto:${site.email}?subject=Enquiry&body=${encodeURIComponent(fallback)}`}>{site.email}</a>.</p>
          <a href={whatsappLink(fallback)} target="_blank" rel="noopener" className="btn btn-primary mt-4">Send on WhatsApp</a>
        </div>
      )}
      <div>
        <button className="btn btn-primary !min-h-14 !px-8 disabled:opacity-70" disabled={sending}>{sending ? "Sending…" : full ? "Send enquiry" : "Send message"}</button>
        <p className="mt-4 text-[.9375rem] text-slate">We use your details only to answer this enquiry. <a className="link" href="/privacy">Privacy</a></p>
      </div>
    </form>
  )
}
