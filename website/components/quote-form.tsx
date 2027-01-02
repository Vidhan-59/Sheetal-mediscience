"use client"

import { Plus, X } from "lucide-react"
import { useEffect, useRef, useState } from "react"
import type { Item } from "@/lib/catalogue"
import { search } from "@/lib/search"
import { site, whatsappLink } from "@/lib/site"

type Kind = "quote" | "api" | "general"
type Result = { ok: boolean; message: string; reference?: string } | null

const documents = ["COA", "SDS", "Method of analysis", "Certificate of origin"]
const label = "mb-1.5 block font-semibold text-navy"
const must = <span className="font-medium text-slate"> (required)</span>

export function QuoteForm({ kind, wanted = [] }: { kind: Kind; wanted?: string[] }) {
  const [ready, setReady] = useState(false)
  const [sending, setSending] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [result, setResult] = useState<Result>(null)
  const [fallback, setFallback] = useState("")
  const [products, setProducts] = useState(wanted)
  const started = useRef(0)
  const form = useRef<HTMLFormElement>(null)
  const notice = useRef<HTMLDivElement>(null)
  const full = kind !== "general"

  useEffect(() => { started.current = Date.now(); setReady(true) }, [])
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
    // Whatever is still in the product box counts too, even if "Add" was not pressed.
    const product = [...new Set([...products, v("product")].filter(Boolean))].join("\n")
    const next: Record<string, string> = {}
    if (full && product.length < 2) next.product = "Enter the product name or CAS number"
    if (full && !v("quantity")) next.quantity = "Enter the quantity you need"
    if (full && !v("country")) next.country = "Enter the destination country"
    if (full && v("company").length < 2) next.company = "Enter your company name"
    if (v("name").length < 2) next.name = "Enter your name"
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v("email"))) next.email = "Enter a valid email address"
    if (!full && v("message").length < 10) next.message = "Tell us what you need, in a sentence or two"
    if (Object.keys(next).length) return fail(next)

    const body = {
      kind, product, quantity: v("quantity"), grade: v("grade"), specification: v("specification"), country: v("country"),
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
        [`Enquiry for ${site.name}`, ["Product", body.product.replace(/\n/g, ", ")], ["Quantity", body.quantity], ["Required grade", body.grade], ["Specification", body.specification], ["Destination", body.country], ["Documents", body.documents.join(", ")], ["Name", body.name], ["Company", body.company], ["Email", body.email], ["Phone", body.phone], ["Message", body.message]]
          .filter((r) => typeof r === "string" || r[1]).map((r) => (typeof r === "string" ? r : r.join(": "))).join("\n"),
      )
      setResult({ ok: false, message: "We could not send your enquiry from this form. Your details are still here." })
    } finally {
      setSending(false)
    }
  }

  if (result?.ok)
    return (
      <div ref={notice} tabIndex={-1} role="status" className="border border-line border-t-2 border-t-blue bg-mist p-[clamp(1.5rem,3vw,2.5rem)] text-navy">
        <h2 className="h2">Enquiry sent</h2>
        <p className="lead mt-4">{result.message}</p>
        {result.reference && <p className="mt-3 text-lg">Your reference: <strong className="num">{result.reference}</strong></p>}
        <button type="button" className="btn btn-primary mt-8" onClick={() => { started.current = Date.now(); setProducts([]); setResult(null) }}>Send another enquiry</button>
      </div>
    )

  const about = (name: string, hint?: string) => [hint && `${name}-hint`, errors[name] && `${name}-error`].filter(Boolean).join(" ") || undefined
  const problem = (name: string) => errors[name] && <p id={`${name}-error`} className="mt-1.5 font-semibold text-danger">{errors[name]}</p>
  const field = (name: string, title: string, { hint, required, ...rest }: React.InputHTMLAttributes<HTMLInputElement> & { hint?: string } = {}) => (
    <div>
      <label htmlFor={name} className={label}>{title}{required && must}</label>
      {hint && <p id={`${name}-hint`} className="mb-2 text-[.9375rem] text-slate">{hint}</p>}
      <input id={name} name={name} className="input" aria-required={required} aria-invalid={Boolean(errors[name])} aria-describedby={about(name, hint)} {...rest} />
      {problem(name)}
    </div>
  )
  const area = (name: string, title: string, rows: number, required = false, hint = "") => (
    <div>
      <label htmlFor={name} className={label}>{title}{required && must}</label>
      {hint && <p id={`${name}-hint`} className="mb-2 text-[.9375rem] text-slate">{hint}</p>}
      <textarea id={name} name={name} rows={rows} maxLength={3000} className="input" aria-required={required} aria-invalid={Boolean(errors[name])} aria-describedby={about(name, hint)} />
      {problem(name)}
    </div>
  )

  return (
    <form ref={form} onSubmit={submit} noValidate className="space-y-11">
      {full && (
        <fieldset className="space-y-6">
          <legend className="h3 mb-5 w-full border-b border-line pb-3 font-semibold text-navy">What you need</legend>
          <ProductField products={products} setProducts={setProducts} title={kind === "api" ? "API name or CAS number" : "Products or CAS numbers"} hint={kind === "api" ? "Include the salt or hydrate form. Add as many as you need." : "Add as many as you need."} error={errors.product} />
          <div className="grid gap-6 sm:grid-cols-2">
            {field("quantity", "Quantity", { required: true, maxLength: 200, placeholder: "For example, 25 kg of each" })}
            {field("country", "Destination country", { required: true, maxLength: 80, autoComplete: "country-name" })}
          </div>
          {field("grade", "Required grade", { maxLength: 200, list: "grades", hint: kind === "api" ? "The pharmacopoeia you work to, or your own specification." : "For example 98%, or your own specification." })}
          <datalist id="grades">{(kind === "api" ? ["IP", "BP", "USP", "Ph. Eur.", "In-house specification"] : ["98%", "99%", "In-house specification"]).map((g) => <option key={g} value={g} />)}</datalist>
          {area("specification", "Limits and other details", 3, false, kind === "api" ? "Particle size, polymorph, impurity or solvent limits." : "Impurity, moisture or residual solvent limits.")}
          <fieldset>
            <legend className="mb-2 font-semibold text-navy">Documents needed</legend>
            <div className="flex flex-wrap gap-2.5">
              {documents.map((d) => (
                <label key={d} className="flex min-h-12 cursor-pointer items-center gap-2.5 rounded-[3px] px-4 shadow-[inset_0_0_0_1px_var(--color-field)] transition-colors hover:bg-mist has-checked:bg-tint has-checked:shadow-[inset_0_0_0_1px_var(--color-blue)] has-focus-visible:outline-3 has-focus-visible:outline-offset-3 has-focus-visible:outline-blue"><input type="checkbox" name="documents" value={d} className="size-5 accent-blue outline-none" />{d}</label>
              ))}
            </div>
          </fieldset>
        </fieldset>
      )}
      <fieldset className="space-y-6">
        <legend className={full ? "h3 mb-5 w-full border-b border-line pb-3 font-semibold text-navy" : "sr-only"}>Your details</legend>
        <div className="grid gap-6 sm:grid-cols-2">
          {field("name", "Name", { required: true, maxLength: 120, autoComplete: "name" })}
          {field("company", "Company", { required: full, maxLength: 160, autoComplete: "organization" })}
          {field("email", "Email", { required: true, type: "email", maxLength: 200, autoComplete: "email" })}
          {field("phone", "Phone or WhatsApp", { type: "tel", maxLength: 60, autoComplete: "tel", placeholder: "With country code" })}
        </div>
        {area("message", full ? "Anything else" : "Message", full ? 3 : 6, !full)}
      </fieldset>
      <div aria-hidden className="absolute -left-[9999px]"><label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
      {result && !result.ok && (
        <div ref={notice} tabIndex={-1} role="alert" className="border border-danger p-6">
          <p className="text-lg font-bold text-danger">{result.message}</p>
          <p className="mt-2">Send them on WhatsApp instead, or email <a className="link" href={`mailto:${site.email}?subject=Enquiry&body=${encodeURIComponent(fallback)}`}>{site.email}</a>.</p>
          <a href={whatsappLink(fallback)} target="_blank" rel="noopener" className="btn btn-primary mt-5">Send on WhatsApp</a>
        </div>
      )}
      <div>
        <button className="btn btn-primary !min-h-13 !px-8 disabled:opacity-60" disabled={sending || !ready}>{sending ? "Sending…" : full ? "Send enquiry" : "Send message"}</button>
        <p className="mt-5 text-[.9375rem] text-slate">We use your details only to answer this enquiry. <a className="link" href="/privacy">Privacy</a></p>
        <noscript><p className="mt-3 font-semibold text-danger">This form needs JavaScript. Please email {site.email} or call {site.people[0].phone} instead.</p></noscript>
      </div>
    </form>
  )
}

/** A list of products, filled from the catalogue while typing, or with any name or CAS number. */
function ProductField({ products, setProducts, title, hint, error }: { products: string[]; setProducts: (p: string[]) => void; title: string; hint: string; error?: string }) {
  const [q, setQ] = useState("")
  const [list, setList] = useState<Item[]>([])
  const [open, setOpen] = useState(false)
  const box = useRef<HTMLDivElement>(null)
  const input = useRef<HTMLInputElement>(null)
  const text = (p: Item) => (p.cas ? `${p.name} (CAS ${p.cas})` : p.name)
  const found = open && q.trim().length > 1 ? search(q, list).filter((p) => !products.includes(text(p))).slice(0, 6) : []
  const add = (value: string) => {
    const v = value.trim()
    if (v && !products.includes(v) && products.length < 20) setProducts([...products, v])
    setQ("")
    input.current?.focus()
  }
  const move = (step: number) => {
    const stops = [...box.current!.querySelectorAll<HTMLElement>("input, [data-stop]")]
    stops[(stops.indexOf(document.activeElement as HTMLElement) + step + stops.length) % stops.length]?.focus()
  }
  return (
    <div>
      <label htmlFor="product" className={label}>{title}{must}</label>
      <p id="product-hint" className="mb-2 text-[.9375rem] text-slate">{hint}</p>
      {products.length > 0 && (
        <ul aria-label="Products in this enquiry" className="mb-3 flex flex-wrap gap-2">
          {products.map((p) => (
            <li key={p} className="flex min-w-0 items-center gap-1 rounded-[3px] bg-tint py-1 pl-3.5 pr-1 font-medium text-navy">
              <span className="min-w-0 break-words py-1 leading-snug">{p}</span>
              <button type="button" aria-label={`Remove ${p}`} className="grid size-9 shrink-0 place-items-center rounded-[3px] hover:bg-white" onClick={() => { setProducts(products.filter((x) => x !== p)); input.current?.focus() }}><X aria-hidden className="size-4" /></button>
            </li>
          ))}
        </ul>
      )}
      <div
        ref={box} className="relative"
        onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false) }}
        onKeyDown={(e) => {
          if (e.key === "Escape") setOpen(false)
          if (found.length && (e.key === "ArrowDown" || e.key === "ArrowUp")) { e.preventDefault(); move(e.key === "ArrowDown" ? 1 : -1) }
        }}
      >
        <input
          ref={input} id="product" name="product" className="input !pr-28" autoComplete="off" maxLength={200} value={q} placeholder={products.length ? "Add another" : "Name or CAS number"}
          aria-required aria-invalid={Boolean(error)} aria-describedby={`product-hint${error ? " product-error" : ""}`}
          onFocus={() => { setOpen(true); if (!list.length) fetch("/search.json").then((r) => (r.ok ? r.json() : [])).then(setList, () => undefined) }}
          onChange={(e) => { setQ(e.target.value); setOpen(true) }}
          onKeyDown={(e) => { if (e.key === "Enter" && q.trim()) { e.preventDefault(); add(q) } }}
        />
        {q.trim() && <button type="button" onClick={() => add(q)} className="absolute right-1 top-1 flex h-10 items-center gap-1.5 rounded-[2px] bg-navy px-3.5 font-semibold text-white"><Plus aria-hidden className="size-4" /> Add</button>}
        {found.length > 0 && (
          <ul data-lenis-prevent className="panel absolute inset-x-0 top-full z-20 mt-2 max-h-80 overflow-y-auto rounded-[3px] bg-white shadow-[0_20px_44px_-16px_rgb(9_31_51/.5),0_0_0_1px_var(--color-line)]">
            {found.map((p) => (
              <li key={p.slug}><button type="button" data-stop onClick={() => add(text(p))} className="flex w-full items-baseline justify-between gap-4 px-3.5 py-2.5 text-left hover:bg-mist focus-visible:bg-mist focus-visible:-outline-offset-2"><span className="font-semibold text-navy">{p.name}</span><span className="num text-[.9375rem] text-slate">{p.cas}</span></button></li>
            ))}
          </ul>
        )}
      </div>
      {error && <p id="product-error" className="mt-1.5 font-semibold text-danger">{error}</p>}
    </div>
  )
}
