import { ArrowRight, Download } from "lucide-react"
import Link from "next/link"
import { CompanyDetails } from "@/components/company-details"
import { Enquire } from "@/components/enquire"
import { Faq } from "@/components/faq"
import { JsonLd } from "@/components/json-ld"
import { ProductTable } from "@/components/product-table"
import { Rows } from "@/components/rows"
import { Scene } from "@/components/scene"
import { Scheme } from "@/components/scheme"
import { SearchBox } from "@/components/search-box"
import { products } from "@/lib/catalogue"
import { guides } from "@/lib/guides"
import { scenes } from "@/lib/images"
import { pageMeta } from "@/lib/seo"
import { cataloguePdf, productPath, site } from "@/lib/site"

export const metadata = pageMeta("/", `Pharma Intermediates and API Supplier | ${site.name}`, site.description)

const mmbi = productPath("2-mercapto-5-methoxybenzimidazole")

const steps = [
  ["Enquiry", "You send the product name or CAS number, the quantity, your specification and the destination."],
  ["Confirmation", "We tell you what we can supply, and against which specification. A sample can be arranged first."],
  ["Quotation", "You get a price, packing and delivery terms for that exact requirement."],
  ["Documents", "COA, safety data sheet and export papers are prepared for the agreed terms and destination."],
  ["Dispatch", "The goods leave by road, sea or air, and we stay in contact until they reach you."],
]
const order = (i: number) => ({ "--i": i }) as React.CSSProperties

export default function Home() {
  return (
    <>
      <section className="on-dark relative z-10 bg-navy text-white">
        <div className="wrap flex flex-col justify-center py-[clamp(2.75rem,6vw,5rem)] lg:min-h-[min(44rem,calc(100svh-7.5rem))]">
          <div className="rise lg:w-[50%]">
            <h1 className="h1 max-w-[21ch] !text-white">Pharma intermediates and APIs from India</h1>
            <p className="lead mt-5 max-w-[48ch] text-pale" style={order(1)}>{site.name} supplies API makers, formulators and laboratories from Ahmedabad. Every order is quoted against your own specification.</p>
            <div className="relative z-10 mt-8 max-w-[34rem]" style={order(2)}><SearchBox id="home-search" /></div>
            <p className="mt-4 text-pale" style={order(3)}>
              For example <Link className="link-dark num text-white" href={mmbi}>37052-78-1</Link>, <Link className="link-dark text-white" href={productPath("2-mercapto-benzimidazole")}>lansoprazole</Link> or <Link className="link-dark text-white" href={productPath("benzhydryl-thioacetamide")}>modafinil</Link>
            </p>
          </div>
        </div>
        <Scene pic={scenes.laboratory} first focus="60% 45%" sizes="(min-width: 1024px) 44vw, 100vw" className="h-[62vw] max-h-96 lg:!absolute lg:inset-y-0 lg:right-0 lg:h-auto lg:max-h-none lg:w-[44%]" />
      </section>

      <section className="wrap section">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-x-12 gap-y-5" data-reveal>
          <div>
            <h2 className="h2">Pharma intermediates we supply</h2>
            <p className="lead mt-2 text-slate">Open a product for its specification, uses, packing and documents.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a href={cataloguePdf} download className="btn btn-line"><Download aria-hidden className="size-[1.125rem]" /> Product catalogue (PDF)</a>
          </div>
        </div>
        <div data-reveal><ProductTable list={products} caption="Pharma intermediates with CAS number, formula, molecular weight, typical assay and the API each is used for" /></div>
        <p className="mt-5 text-slate">Need something that is not listed? <Link className="link" href="/request-a-quote">Send us the CAS number</Link> and we will check whether it can be sourced.</p>
      </section>

      <section className="border-y border-line bg-mist">
        <div className="wrap section">
          <div className="mb-10 max-w-[46rem]" data-reveal>
            <h2 className="h2">Where an intermediate fits</h2>
            <p className="lead mt-3">An API maker buys part of the molecule ready to use, and builds the rest. In published routes to omeprazole, our benzimidazole supplies the half shown in blue.</p>
          </div>
          <Scheme />
          <p className="small mt-9 text-slate">Shown in outline. The full process has more steps and reagents. <Link className="link" href={mmbi}>See this intermediate</Link></p>
        </div>
      </section>

      <section className="wrap section grid gap-x-16 gap-y-8 lg:grid-cols-[1fr_1.25fr]">
        <div data-reveal>
          <h2 className="h2">APIs on enquiry</h2>
          <p className="lead mt-3">We take API enquiries one molecule at a time, and confirm availability and documents before we quote.</p>
          <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
            <Link href="/request-a-quote?type=api" className="btn btn-primary">Send an API enquiry</Link>
            <Link href="/apis" className="link py-1">Intermediates by API</Link>
          </div>
        </div>
        <div data-reveal style={order(1)}>
          <Rows rows={[
            ["Molecule", "API name, salt form and CAS number"],
            ["Standard", "IP, BP, USP, Ph. Eur. or your own specification"],
            ["Quantity", "For the trial and for regular orders"],
            ["Documents", "Whatever your quality team needs to approve a source"],
            ["Destination", "Country of use, and the delivery port or city"],
          ]} />
        </div>
      </section>

      <section className="border-t border-line lg:grid lg:grid-cols-2">
        <Scene pic={scenes.warehouse} sizes="(min-width: 1024px) 50vw, 100vw" focus="35% 50%" className="h-[60vw] max-h-[26rem] lg:h-auto lg:max-h-none" />
        <div className="px-[clamp(1.25rem,3.6vw,3rem)] py-[clamp(3rem,5.5vw,5rem)] lg:pl-14 xl:pr-[max(3rem,calc((100vw-84rem)/2+3rem))]">
          <h2 className="h2" data-reveal>From enquiry to delivery</h2>
          <ol className="mt-6 border-b border-line">
            {steps.map(([t, d], i) => (
              <li key={t} className="grid grid-cols-[2rem_1fr] gap-x-2 border-t border-line py-4" data-reveal style={order(i)}><span className="num font-semibold text-blue">{i + 1}</span><div><h3 className="!text-[1.0625rem]">{t}</h3><p className="mt-0.5 text-slate">{d}</p></div></li>
            ))}
          </ol>
        </div>
      </section>

      <section className="border-t border-line">
        <div className="wrap section grid gap-x-16 gap-y-12 lg:grid-cols-[1.25fr_1fr]">
          <div data-reveal>
            <h2 className="h2 mb-5">Common questions</h2>
            <Faq list={[
              [`What does ${site.name} supply?`, "Pharma intermediates and active pharmaceutical ingredients (APIs) for companies and laboratories. The intermediates listed here include benzimidazole thiols for omeprazole and lansoprazole, diphenyl building blocks and aryl acids."],
              ["Where is the company based?", `In Ahmedabad, Gujarat, India. Export orders leave from ${site.ports.slice(0, -1).join(", ")} or ${site.ports.at(-1)}, on EXW, FOB, CFR or CIF terms.`],
              ["How do I get a price?", "Send the product or CAS number, the quantity, the grade and the destination country. There is no price list, because grade, documents and destination change the offer."],
              ["Which documents can I ask for?", "A certificate of analysis for the batch, a safety data sheet, the method of analysis and a certificate of origin. Ask for any other statement in your enquiry, and we confirm it before you order."],
            ]} />
          </div>
          <div data-reveal style={order(1)}>
            <h2 className="h2 mb-5">Guides for buyers</h2>
            <ul className="border-b border-line">
              {guides.map((g) => (<li key={g.slug} className="border-t border-line"><Link href={`/guides/${g.slug}`} className="group flex items-center justify-between gap-6 py-4 font-semibold leading-snug text-navy transition-colors hover:text-blue">{g.title}<ArrowRight aria-hidden className="arrow size-[1.125rem] shrink-0 text-blue" /></Link></li>))}
            </ul>
          </div>
        </div>
      </section>

      <CompanyDetails />
      <Enquire />
      <JsonLd data={{ "@context": "https://schema.org", "@type": "WebSite", "@id": `${site.url}/#website`, name: site.name, url: site.url, inLanguage: "en", publisher: { "@id": `${site.url}/#organization` } }} />
    </>
  )
}
