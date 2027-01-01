import { ChevronRight } from "lucide-react"
import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ContactBand } from "@/components/contact-band"
import { JsonLd } from "@/components/json-ld"
import { Formula, ProductList } from "@/components/product-list"
import { Structure } from "@/components/structure"
import { getFamily, getProduct, products, productsIn } from "@/lib/products"
import { pageMeta } from "@/lib/seo"
import { site, whatsappLink } from "@/lib/site"

type Props = { params: Promise<{ slug: string }> }
export const dynamicParams = false
export const generateStaticParams = () => products.map(({ slug }) => ({ slug }))

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = getProduct((await params).slug)
  if (!p) return {}
  return pageMeta(`/products/${p.slug}`, p.cas ? `${p.name}, CAS ${p.cas}` : p.name, `${p.summary} Quoted to your specification from Ahmedabad, India.`)
}

export default async function ProductPage({ params }: Props) {
  const p = getProduct((await params).slug)
  if (!p) notFound()
  const family = getFamily(p.family)
  const facts: [string, React.ReactNode][] = (
    [
      ["CAS number", p.cas && <span className="num">{p.cas}</span>],
      ["Molecular formula", p.formula && <Formula text={p.formula} />],
      ["Molecular weight", p.weight && <span className="num">{p.weight}</span>],
      ["Typical grade", p.grade ?? "To your specification"],
      ["Form", p.form],
      ["Appearance", p.appearance],
      ["Melting point", p.meltingPoint],
      ["Storage", p.storage],
      ["Hazard", p.hazard],
    ] as [string, React.ReactNode][]
  ).filter(([, v]) => v)
  const related = productsIn(p.family).filter((x) => x.slug !== p.slug).slice(0, 4)

  return (
    <>
      <div className="bg-mist">
        <div className="wrap py-8 md:pb-16">
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-1.5 text-[.9375rem] text-slate">
              <li><Link className="inline-block py-1.5 hover:underline" href="/products">Products</Link></li>
              <li aria-hidden><ChevronRight className="size-4" /></li>
              <li><Link className="inline-block py-1.5 hover:underline" href={`/products?range=${family.slug}`}>{family.name}</Link></li>
            </ol>
          </nav>
          <div className="mt-6 grid items-center gap-10 lg:grid-cols-[1fr_26rem] lg:gap-16">
            <div>
              <h1 className="h1 break-words !text-[clamp(1.9rem,4.4vw,3.1rem)]">{p.name}</h1>
              {p.cas && <p className="num mt-4 text-lg font-semibold text-navy">CAS {p.cas}{p.abbreviation && <span className="font-medium text-slate">, also called {p.abbreviation}</span>}</p>}
              <p className="lead mt-4">{p.summary}</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link href={`/request-a-quote?product=${p.slug}`} className="btn btn-primary">Request a quote</Link>
                <a href={whatsappLink(`Hello ${site.name}, please quote for ${p.name}${p.cas ? ` (CAS ${p.cas})` : ""}.`)} target="_blank" rel="noopener" className="btn btn-line">Ask on WhatsApp</a>
              </div>
            </div>
            <div className="rounded-[14px] bg-white p-5"><Structure product={p} className="h-64 w-full md:h-72" /></div>
          </div>
        </div>
      </div>

      <div className="wrap section grid gap-14 lg:grid-cols-[1.25fr_1fr] lg:gap-20">
        <section>
          <h2 className="h2 !text-[1.75rem]">Product data</h2>
          <dl className="mt-6 border-t-2 border-navy">
            {facts.map(([k, v]) => (
              <div key={k} className="grid gap-x-6 border-b border-line py-3.5 sm:grid-cols-[11rem_1fr]">
                <dt className="font-semibold text-navy">{k}</dt><dd className="min-w-0">{v}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-4 text-[.9375rem] text-slate">General reference data. The specification for your order is confirmed in the quotation and the batch COA.</p>
        </section>
        <div className="space-y-10">
          {p.usedFor && (
            <section>
              <h2 className="h3">Intermediate for</h2>
              <p className="mt-2">{p.usedFor.join(", ")}</p>
            </section>
          )}
          <section>
            <h2 className="h3">Typical uses</h2>
            <ul className="mt-2 list-disc space-y-1 pl-5 marker:text-green">{p.uses.map((u) => <li key={u}>{u}</li>)}</ul>
          </section>
          {p.synonyms.length > 0 && (
            <section>
              <h2 className="h3">Other names</h2>
              <ul className="mt-2 space-y-1 break-words">{p.synonyms.map((s) => <li key={s}>{s}</li>)}</ul>
            </section>
          )}
          <section>
            <h2 className="h3">Documents</h2>
            <p className="mt-2">COA and SDS on request. <Link className="link" href="/quality">See all documents</Link></p>
          </section>
        </div>
      </div>

      {related.length > 0 && (
        <section className="wrap pb-20">
          <h2 className="h2 mb-7 !text-[1.75rem]">More {family.name.toLowerCase()}</h2>
          <ProductList items={related} />
        </section>
      )}
      <ContactBand />
      <JsonLd data={{ "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Products", item: `${site.url}/products` }, { "@type": "ListItem", position: 2, name: p.name, item: `${site.url}/products/${p.slug}` }] }} />
    </>
  )
}
