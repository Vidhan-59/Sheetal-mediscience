import { Download } from "lucide-react"
import Link from "next/link"
import { Enquire } from "@/components/enquire"
import { Faq } from "@/components/faq"
import { JsonLd } from "@/components/json-ld"
import { PageHead } from "@/components/page-head"
import { ProductCard } from "@/components/product-card"
import { groups, products } from "@/lib/catalogue"
import { materialImg } from "@/lib/images"
import { pageMeta } from "@/lib/seo"
import { cataloguePdf, productPath, site } from "@/lib/site"

export const metadata = pageMeta("/pharma-intermediates", "Pharma Intermediates Supplier in Ahmedabad, India", "Pharma intermediates supplier in Ahmedabad, India: benzimidazole thiols, diphenyl nitriles and acids with CAS numbers and data. Request a quote today.", "pharma-intermediates")

const ask = ["CAS number, and the name you use in-house", "Assay, and limits for related substances", "Moisture and residual solvent limits", "Quantity for the trial and for regular orders", "Destination country, and the documents you need"]

export default function IntermediatesPage() {
  return (
    <>
      <PageHead title="Pharma intermediates" path={[["Pharma intermediates", "/pharma-intermediates"]]} picture={{ ...materialImg("2-mercapto-5-methoxybenzimidazole"), alt: "Pale powder in a glass dish on a laboratory bench" }} focus="50% 62%">
        <p>We supply pharma intermediates to companies that make APIs. Each one is quoted against your assay and impurity limits.</p>
        <div className="mt-7 flex flex-wrap gap-3">
          <Link href="/request-a-quote" className="btn btn-primary">Request a quote</Link>
          <a href={cataloguePdf} download className="btn btn-line"><Download aria-hidden className="size-[1.125rem]" /> Product catalogue (PDF)</a>
        </div>
      </PageHead>
      <div className="wrap section space-y-[clamp(3rem,5vw,4.5rem)]">
        {groups.map((g) => (
          <section key={g.key} aria-labelledby={g.key} className="grid gap-x-12 gap-y-6 lg:grid-cols-[1fr_2.1fr]">
            <div className="self-start lg:sticky lg:top-28" data-reveal><h2 id={g.key} className="h2">{g.name}</h2><p className="mt-2 text-slate">{g.text}</p></div>
            <ul className="grid gap-5 sm:grid-cols-2">{products.filter((p) => p.group === g.key).map((p, i) => <li key={p.slug} data-reveal style={{ "--i": i } as React.CSSProperties}><ProductCard p={p} /></li>)}</ul>
          </section>
        ))}
      </div>
      <section className="border-t border-line bg-mist">
        <div className="wrap section grid gap-x-16 gap-y-12 lg:grid-cols-[1fr_1.4fr]">
          <div data-reveal>
            <h2 className="h2 mb-5">What to send for an exact quote</h2>
            <ul className="border-b border-line">{ask.map((t) => <li key={t} className="border-t border-line py-3">{t}</li>)}</ul>
          </div>
          <div data-reveal>
            <h2 className="h2 mb-5">Common questions</h2>
            <Faq list={[
              ["What is a pharma intermediate?", "A material made on the way to an API. It goes through at least one more chemical or purification step before it becomes the API."],
              ["Can you supply an intermediate that is not listed?", "Send the CAS number. We will tell you whether we can source it, and to which specification, before you commit to anything."],
              ["Can I test a sample first?", "Sample terms are agreed for each enquiry. Include the specification you test against and your delivery address."],
              ["Do you ask what the material is for?", "We may ask about your company and the intended use before we quote, because some intermediates fall under precursor or import rules in certain countries."],
            ]} />
          </div>
        </div>
      </section>
      <Enquire />
      <JsonLd data={{ "@context": "https://schema.org", "@type": "ItemList", name: "Pharma intermediates", numberOfItems: products.length, itemListElement: products.map((p, i) => ({ "@type": "ListItem", position: i + 1, name: p.cas ? `${p.name}, CAS ${p.cas}` : p.name, url: `${site.url}${productPath(p.slug)}` })) }} />
    </>
  )
}
