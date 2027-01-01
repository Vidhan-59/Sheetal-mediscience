import { PageHead } from "@/components/page-head"
import { QuoteForm } from "@/components/quote-form"
import { getProduct } from "@/lib/products"
import { pageMeta } from "@/lib/seo"
import { site, whatsappLink } from "@/lib/site"

export const metadata = pageMeta("/request-a-quote", "Request a Quote", "Request a quotation for pharma intermediates, catalysts or APIs. Send the product or CAS number, quantity, specification and destination.")

type Props = { searchParams: Promise<Record<string, string | string[] | undefined>> }
const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v) ?? ""

export default async function QuotePage({ searchParams }: Props) {
  const q = await searchParams
  const p = getProduct(one(q.product))
  const isApi = one(q.type) === "api"
  const product = p ? `${p.name}${p.cas ? ` (CAS ${p.cas})` : ""}` : one(q.name).slice(0, 200)
  return (
    <>
      <PageHead title={isApi ? "Send an API enquiry" : "Request a quote"}>The more exact your specification, the more exact our quotation. Only the marked fields are required.</PageHead>
      <div className="wrap section grid gap-14 lg:grid-cols-[1.6fr_1fr] lg:gap-20">
        <QuoteForm key={`${product}${isApi}`} kind={isApi ? "api" : "quote"} product={product} />
        <aside className="self-start rounded-box bg-mist p-7">
          <h2 className="h3">Prefer to talk?</h2>
          <ul className="mt-3">
            {site.people.map((x) => (<li key={x.digits} className="py-1.5"><a className="link num" href={`tel:+${x.digits}`}>{x.phone}</a> <span className="text-slate">{x.name}</span></li>))}
            <li className="py-1.5"><a className="link" href={whatsappLink(`Hello ${site.name}, please quote for ${product || "the following product"}.`)} target="_blank" rel="noopener">Message on WhatsApp</a></li>
            <li className="break-words py-1.5"><a className="link" href={`mailto:${site.email}`}>{site.email}</a></li>
          </ul>
          <p className="mt-4 text-[.9375rem] text-slate">{site.hours}</p>
        </aside>
      </div>
    </>
  )
}
