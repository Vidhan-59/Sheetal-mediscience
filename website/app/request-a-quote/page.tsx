import { PageHead } from "@/components/page-head"
import { QuoteForm } from "@/components/quote-form"
import { getProduct } from "@/lib/catalogue"
import { pageMeta } from "@/lib/seo"
import { site, whatsappLink } from "@/lib/site"

export const metadata = pageMeta("/request-a-quote", "Request a Quote for Pharma Intermediates and APIs", "Request a quote for pharma intermediates or APIs. Send the product or CAS number, quantity, required grade and country, and we reply with an offer.")

type Props = { searchParams: Promise<Record<string, string | string[] | undefined>> }
const all = (v: string | string[] | undefined) => (Array.isArray(v) ? v : v ? [v] : [])

export default async function QuotePage({ searchParams }: Props) {
  const q = await searchParams
  const isApi = all(q.type)[0] === "api"
  const known = all(q.product).slice(0, 12).map(getProduct).filter((p) => p !== undefined)
  const wanted = [...known.map((p) => `${p.name}${p.cas ? ` (CAS ${p.cas})` : ""}`), ...all(q.name).slice(0, 1).map((n) => n.slice(0, 200))]
  return (
    <>
      <PageHead title={isApi ? "Request a quote for an API" : "Request a quote"} path={[["Request a quote", "/request-a-quote"]]}>The more exact your specification, the more exact our quotation. Only the fields marked “required” must be filled in.</PageHead>
      <div className="wrap section grid gap-x-16 gap-y-12 lg:grid-cols-[1.9fr_1fr]">
        <QuoteForm key={`${wanted}${isApi}`} kind={isApi ? "api" : "quote"} wanted={wanted} />
        <aside className="self-start border border-line border-t-2 border-t-blue bg-mist p-6 lg:sticky lg:top-28">
          <h2 className="h3">Prefer to talk?</h2>
          <ul className="mt-4 border-b border-line">
            {site.people.map((x) => (<li key={x.digits} className="border-t border-line py-3"><a className="num block font-semibold text-navy underline-offset-4 hover:underline" href={`tel:+${x.digits}`}>{x.phone}</a><span className="text-slate">{x.name}</span></li>))}
            <li className="border-t border-line py-3"><a className="link" href={whatsappLink(`Hello ${site.name}, please quote for ${wanted.join(", ") || "the following product"}.`)} target="_blank" rel="noopener">Message on WhatsApp</a></li>
            <li className="break-words border-t border-line py-3"><a className="link" href={`mailto:${site.email}`}>{site.email}</a></li>
          </ul>
          <p className="mt-4 text-slate">{site.hours}</p>
        </aside>
      </div>
    </>
  )
}
