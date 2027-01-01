import { ArrowDown, ArrowRight } from "lucide-react"
import type { Metadata } from "next"
import Link from "next/link"
import { ContactBand } from "@/components/contact-band"
import { ProductList } from "@/components/product-list"
import { ProductSearch } from "@/components/product-search"
import { families, productsIn } from "@/lib/products"
import { site } from "@/lib/site"

export const metadata: Metadata = { alternates: { canonical: "/" }, openGraph: { title: `${site.name} | APIs and Pharma Intermediates`, description: site.description, url: "/", siteName: site.name, type: "website" } }

const steps = [
  ["Enquiry", "You send the product, quantity, specification and destination."],
  ["Confirmation", "We confirm what can be supplied, and against which specification."],
  ["Quotation", "You receive price, packing and terms for that requirement."],
  ["Documents", "Paperwork is prepared for the agreed terms and destination."],
  ["Despatch", "The shipment is coordinated and tracked to delivery."],
]

export default function Home() {
  return (
    <>
      <section className="bg-mist">
        <div className="wrap grid items-center gap-12 py-12 md:py-16 lg:grid-cols-[1.08fr_.92fr] lg:gap-16 lg:py-20">
          <div>
            <h1 className="h1 max-w-[15ch] lg:!text-[3.75rem]">Pharma intermediates and APIs, quoted to your specification</h1>
            <p className="lead mt-6 !max-w-[46ch]">For API makers, contract manufacturers and laboratories. Supplied from Ahmedabad, India.</p>
            <div className="mt-8 max-w-xl"><ProductSearch /></div>
            <p className="mt-4 text-slate">
              Try <Link className="link num" href="/products/2-mercapto-5-methoxybenzimidazole">37052-78-1</Link>, <Link className="link" href="/products/tetrabutyl-ammonium-bromide">TBAB</Link> or <Link className="link" href="/products?q=modafinil">modafinil</Link>
            </p>
          </div>

          <figure className="rounded-[14px] bg-white p-6 shadow-[0_24px_60px_-36px_rgba(8,31,51,.5)] sm:p-8">
            <div className="grid items-center gap-x-4 sm:grid-cols-[minmax(0,1fr)_12.5rem]">
              <img src="/structures/2-mercapto-5-methoxybenzimidazole.svg" alt="Structure of 2-mercapto-5-methoxybenzimidazole" width={480} height={360} className="h-36 w-full object-contain sm:h-40" />
              <div>
                <p className="text-sm font-bold text-green">Intermediate we supply</p>
                <p className="mt-1 font-bold leading-snug text-navy">2-Mercapto-5-Methoxy&shy;benzimidazole</p>
                <p className="num text-slate">CAS 37052-78-1</p>
              </div>
            </div>
            <div className="my-3 flex items-center gap-4 text-slate" aria-hidden>
              <span className="h-px flex-1 bg-line" /><ArrowDown className="size-6 text-blue" /><span className="h-px flex-1 bg-line" />
            </div>
            <div className="grid items-center gap-x-4 sm:grid-cols-[minmax(0,1fr)_12.5rem]">
              <img src="/structures/omeprazole.svg" alt="Structure of omeprazole" width={480} height={360} className="h-36 w-full object-contain sm:h-40" />
              <div>
                <p className="text-sm font-bold text-blue">API it is used to make</p>
                <p className="mt-1 font-bold leading-snug text-navy">Omeprazole</p>
                <p className="num text-slate">CAS 73590-58-6</p>
              </div>
            </div>
            <figcaption className="mt-5 border-t border-line pt-4 text-sm text-slate">A documented route, shown in outline. Further steps and reagents are needed between the two.</figcaption>
          </figure>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="mb-9 flex flex-wrap items-end justify-between gap-5">
            <div>
              <h2 className="h2">Pharma intermediates</h2>
              <p className="lead mt-3">Benzimidazole and diphenyl building blocks. Grades are typical; the final specification is agreed per order.</p>
            </div>
            <Link href="/products" className="btn btn-line">See all products <ArrowRight aria-hidden className="size-4" /></Link>
          </div>
          <ProductList items={productsIn("intermediates")} />
        </div>
      </section>

      <section className="on-dark bg-navy text-white">
        <div className="wrap section grid gap-12 lg:grid-cols-[1fr_1fr] lg:gap-20">
          <div>
            <h2 className="h2 !text-white">Looking for an API?</h2>
            <p className="mt-5 max-w-[48ch] text-lg text-[#d5e6ef]">We take API enquiries one by one. Tell us which molecule and which pharmacopoeia you work to, and we confirm availability and documents before quoting.</p>
            <Link href="/request-a-quote?type=api" className="btn btn-mint mt-8">Send an API enquiry</Link>
          </div>
          <div>
            <h3 className="h3 !text-white">What to include</h3>
            <ul className="mt-4 border-t border-[#3b5f7d]">
              {["API name and CAS number", "Pharmacopoeia: IP, BP, USP or Ph. Eur.", "Quantity, for trial and for regular orders", "Documents your quality team needs", "Destination country"].map((t) => (
                <li key={t} className="border-b border-[#3b5f7d] py-3.5">{t}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap grid gap-14 lg:grid-cols-2 lg:gap-20">
          {families.slice(1).map((f) => (
            <div key={f.slug}>
              <h2 className="h2 !text-[1.875rem]">{f.name}</h2>
              <p className="mt-3 text-slate">{f.description}</p>
              <ul className="mt-6 columns-1 gap-8 sm:columns-2">
                {productsIn(f.slug).map((p) => (
                  <li key={p.slug} className="break-inside-avoid">
                    <Link href={`/products/${p.slug}`} className="inline-block py-1.5 font-semibold leading-snug text-blue underline-offset-4 hover:underline">{p.name}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="section border-t border-line">
        <div className="wrap">
          <h2 className="h2">From enquiry to delivery</h2>
          <ol className="mt-10 grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-5">
            {steps.map(([t, d], i) => (
              <li key={t} className="border-t-2 border-navy pt-4">
                <h3 className="h3"><span className="num mr-2 text-green">{i + 1}</span>{t}</h3>
                <p className="mt-2 text-slate">{d}</p>
              </li>
            ))}
          </ol>
          <p className="mt-10">Need a COA or SDS first? <Link className="link" href="/quality">See which documents we provide</Link></p>
        </div>
      </section>

      <ContactBand />
    </>
  )
}
