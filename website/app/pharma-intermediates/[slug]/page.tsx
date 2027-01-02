import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { Breadcrumb } from "@/components/breadcrumb"
import { CopyButton } from "@/components/copy-button"
import { Enquire } from "@/components/enquire"
import { Faq } from "@/components/faq"
import { Formula } from "@/components/formula"
import { Gallery } from "@/components/gallery"
import { JsonLd } from "@/components/json-ld"
import { ProductCard } from "@/components/product-card"
import { StickyAsk } from "@/components/sticky-ask"
import { getProduct, products } from "@/lib/catalogue"
import molecules from "@/lib/catalogue/molecules.json"
import { shareImg } from "@/lib/images"
import { pageMeta } from "@/lib/seo"
import { productPath, site, whatsappLink } from "@/lib/site"
import { elements, type Molecule } from "@/lib/viewer"

type Props = { params: Promise<{ slug: string }> }
export const dynamicParams = false
export const generateStaticParams = () => products.map(({ slug }) => ({ slug }))

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = getProduct((await params).slug)
  return p ? pageMeta(productPath(p.slug), `${p.name} Supplier, ${p.cas ? `CAS ${p.cas}` : "India"}`, p.description, p.slug) : {}
}

export default async function ProductPage({ params }: Props) {
  const p = getProduct((await params).slug)
  if (!p) notFound()
  const mol = p.molecule ? (molecules as unknown as Record<string, Molecule>)[p.slug] : undefined
  const keys = mol ? [...new Set(mol.a.map(([e]) => e))].sort((a, b) => "CHNOS".indexOf(a) - "CHNOS".indexOf(b)).map((e) => elements[e]) : []
  const ask = `/request-a-quote?product=${p.slug}`
  const chat = whatsappLink(`Hello ${site.name}, please quote for ${p.name}${p.cas ? ` (CAS ${p.cas})` : ""}.`)
  const facts: [string, React.ReactNode][] = [
    ["CAS number", p.cas ? <span className="num">{p.cas}</span> : "Confirmed with you before we quote"],
    ...(p.ec ? [["EC number", <span key="ec" className="num">{p.ec}</span>] as [string, React.ReactNode]] : []),
    ...(p.formula ? [["Molecular formula", <Formula key="f" text={p.formula} />], ["Molecular weight", <span key="w" className="num">{p.weight}</span>]] as [string, React.ReactNode][] : []),
    ["Appearance", "Solid. Colour and form are stated on the certificate of analysis"],
    ["Assay", p.grade ? `${p.grade} typical. The limit is agreed for each order` : "Agreed for each order"],
    ["Impurities", "Related substances, moisture and residual solvents to your limits"],
    ["Pharmacopoeia", "Supplied to an agreed specification, not as a pharmacopoeia grade"],
    ...(p.synonyms ? [["Other names", p.synonyms.join(", ")] as [string, string]] : []),
  ]
  const documents: [string, string][] = [
    ["Certificate of analysis (COA)", "For the batch, on request"],
    ["Safety data sheet (SDS or MSDS)", "On request"],
    ["Method of analysis", "On request"],
    ["TSE/BSE statement", "Ask in your enquiry. We confirm before you order"],
    ["DMF", "None is claimed for this intermediate"],
  ]
  const faqs: [string, string][] = [...p.faqs, [`Which documents come with ${p.name}?`, "A certificate of analysis for the batch and a safety data sheet, on request. Tell us about any other statement your quality team needs, and we will say whether it can be provided."]]
  const key = facts.filter(([k]) => ["CAS number", "Molecular formula", "Molecular weight", "Assay"].includes(k))
  const row = ([k, v]: [string, React.ReactNode]) => (<div key={k} className="data-row"><dt className="font-semibold text-navy">{k}</dt><dd className="min-w-0 break-words">{v}</dd></div>)

  return (
    <>
      <div className="wrap pb-[clamp(3rem,5vw,4.5rem)] pt-6">
        <Breadcrumb list={[["Pharma intermediates", "/pharma-intermediates"], [p.name, productPath(p.slug)]]} className="mb-6 text-slate" />
        <div className="grid grid-cols-[minmax(0,1fr)] items-start gap-x-14 gap-y-9 lg:grid-cols-2">
          <div className="lg:order-last">
            <h1 className="h1 break-words !text-[clamp(1.75rem,2.9vw,2.5rem)]">{p.name} <span className="font-normal text-slate">intermediate</span></h1>
            <p className="lead mt-3">{p.summary}</p>
            <dl className="mt-6 border-b border-line">
              {p.cas && <div className="data-row"><dt className="font-semibold text-navy">CAS number</dt><dd className="flex items-center gap-1"><span className="num">{p.cas}</span><CopyButton value={p.cas} label="CAS number" className="-my-1.5" /></dd></div>}
              {key.filter(([k]) => !p.cas || k !== "CAS number").map(row)}
              {p.usedFor && row(["Used to make", p.usedFor.join(", ")])}
            </dl>
            <div className="mt-7 flex flex-wrap gap-3" data-ask>
              <Link href={ask} className="btn btn-primary">Request a quote</Link>
              <a href={chat} target="_blank" rel="noopener" className="btn btn-line">Ask on WhatsApp</a>
            </div>
          </div>
          <Gallery slug={p.slug} name={p.name} photoAlt={p.photoAlt} mol={mol} keys={keys} />
        </div>
      </div>

      <div className="border-y border-line bg-mist">
        <div className="wrap section grid grid-cols-[minmax(0,1fr)] gap-x-14 gap-y-12 lg:grid-cols-2">
          <section>
            <h2 className="h2">Overview</h2>
            <div className="mt-4 max-w-[64ch] space-y-4">{p.overview.map((t) => <p key={t}>{t}</p>)}</div>
          </section>
          <section>
            <h2 className="h2">Specification</h2>
            <dl className="mt-5 border-b border-line">{facts.map(row)}</dl>
            <p className="small mt-3 text-slate">General reference data. The specification for your order is confirmed in the quotation.</p>
          </section>
        </div>
      </div>

      <div className="wrap section grid grid-cols-[minmax(0,1fr)] gap-x-14 gap-y-10 lg:grid-cols-3">
        <section>
          <h2 className="h3 border-b border-line pb-3">Applications</h2>
          <ul className="mt-4 list-disc space-y-1.5 pl-5 marker:text-blue">{p.applications.map((u) => <li key={u}>{u}</li>)}</ul>
          {p.usedFor && <p className="mt-4">Documented in published routes to <strong className="font-semibold text-navy">{p.usedFor.join(" and ").toLowerCase()}</strong>. For further manufacture only.</p>}
        </section>
        <section>
          <h2 className="h3 border-b border-line pb-3">Packing and storage</h2>
          <p className="mt-4">Lined bags, or fibre drums with an inner liner. Pack size and labels are agreed for each order.</p>
          <p className="mt-3">{p.storage}</p>
          {p.hazard && <p className="mt-3">{p.hazard}</p>}
        </section>
        <section>
          <h2 className="h3 border-b border-line pb-3">Regulatory status</h2>
          <p className="mt-4">This is an intermediate for further manufacture. It is not an API or a medicine, and it is not for human or animal use.</p>
          {p.regulatory && <p className="mt-3">{p.regulatory}</p>}
        </section>
      </div>

      <div className="border-t border-line">
        <div className="wrap section grid grid-cols-[minmax(0,1fr)] gap-x-14 gap-y-12 lg:grid-cols-2">
          <section>
            <h2 className="h2">Documents</h2>
            <dl className="mt-5 border-b border-line">{documents.map(row)}</dl>
            <p className="mt-4"><Link className="link" href="/quality">What each document contains</Link></p>
          </section>
          <section>
            <h2 className="h2 mb-5">Questions</h2>
            <Faq list={faqs} />
          </section>
        </div>
      </div>

      <section className="border-t border-line bg-mist">
        <div className="wrap section grid gap-x-12 gap-y-6 lg:grid-cols-[1fr_2.1fr]">
          <div><h2 className="h2">Related intermediates</h2><Link className="link mt-3 inline-block py-1" href="/pharma-intermediates">All pharma intermediates</Link></div>
          <ul className="grid gap-5 sm:grid-cols-2">{p.related.map((s) => <li key={s}><ProductCard p={getProduct(s)!} /></li>)}</ul>
        </div>
      </section>
      <Enquire title="Ask for a quotation" text={`Send the quantity, grade and destination for ${p.name}. We reply with what we can supply, and a price.`} href={ask} />
      <StickyAsk href={ask} whatsapp={chat} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Product",
          name: p.name,
          ...(p.synonyms && { alternateName: p.synonyms }),
          description: p.overview[0],
          category: "Pharma intermediate",
          url: `${site.url}${productPath(p.slug)}`,
          image: `${site.url}${shareImg(p.slug)}`,
          additionalProperty: [["CAS number", p.cas], ["Molecular formula", p.formula], ["Molecular weight", p.weight], ["Typical assay", p.grade]].filter(([, v]) => v).map(([name, value]) => ({ "@type": "PropertyValue", name, value })),
        }}
      />
    </>
  )
}
