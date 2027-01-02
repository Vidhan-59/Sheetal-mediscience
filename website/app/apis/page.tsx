import { ArrowRight } from "lucide-react"
import Link from "next/link"
import { Enquire } from "@/components/enquire"
import { Faq } from "@/components/faq"
import { PageHead } from "@/components/page-head"
import { products } from "@/lib/catalogue"
import { materialImg, structureImg } from "@/lib/images"
import { pageMeta } from "@/lib/seo"
import { productPath } from "@/lib/site"

export const metadata = pageMeta("/apis", "API Sourcing from India for Pharma Manufacturers", "API sourcing from India for generic manufacturers and formulators. Send the molecule, CAS number and pharmacopoeia, and request a quote for your grade.", "apis")

const details = [
  ["Molecule", "API name, salt or hydrate form, and CAS number.", "Each salt form of an API has its own CAS number."],
  ["Standard", "IP, BP, USP, Ph. Eur. or your in-house specification.", "Test limits differ between pharmacopoeias."],
  ["Physical needs", "Particle size, polymorph or bulk density, if they matter.", "These affect how the API behaves in your formulation."],
  ["Documents", "COA, method of analysis, GMP certificate, DMF or CEP status.", "Your quality team needs them to approve a source."],
  ["Quantity", "Sample, trial lot and regular volume.", "Each is quoted differently."],
  ["Destination", "Country of use, and delivery port or city.", "Import rules for APIs depend on the country."],
]

export default function ApisPage() {
  return (
    <>
      <PageHead title="APIs, sourced on enquiry" path={[["APIs", "/apis"]]} picture={{ ...materialImg("2-phenyl-butyric-acid"), alt: "White powder on a laboratory bench" }}>
        <p>API sourcing works one molecule at a time here. Tell us the API and the standard you work to. We confirm availability and documents before you receive a price.</p>
        <Link href="/request-a-quote?type=api" className="btn btn-primary mt-7">Send an API enquiry</Link>
      </PageHead>
      <section className="wrap section">
        <h2 className="h2" data-reveal>What we need to quote an API</h2>
        <dl className="mt-6 border-b border-line" data-reveal>
          {details.map(([t, what, why]) => (
            <div key={t} className="grid gap-x-10 gap-y-1 border-t border-line py-4 md:grid-cols-[12rem_1.1fr_1fr]">
              <dt className="font-semibold text-navy">{t}</dt><dd>{what}</dd><dd className="text-slate">{why}</dd>
            </div>
          ))}
        </dl>
      </section>
      <section className="border-y border-line bg-mist">
        <div className="wrap section">
          <h2 className="h2" data-reveal>Making the API yourself?</h2>
          <p className="lead mt-2 text-slate" data-reveal>These intermediates are documented in published routes to the APIs named here.</p>
          <ul className="mt-7 border-b border-line" data-reveal>
            {products.filter((p) => p.usedFor).map((p) => (
              <li key={p.slug} className="border-t border-line">
                <Link href={productPath(p.slug)} className="group grid grid-cols-[minmax(0,1fr)_6rem] items-center gap-x-6 gap-y-1 py-3 sm:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)_7rem_1.5rem] md:gap-x-10">
                  <span className="text-lg font-semibold leading-snug text-navy">{p.usedFor!.join(", ")}</span>
                  <span className="break-words leading-snug max-sm:order-last max-sm:col-span-2"><span className="text-blue underline-offset-4 group-hover:underline">{p.name}</span><span className="num small block text-slate">CAS {p.cas}</span></span>
                  <img src={structureImg(p.slug, true)} alt="" width={112} height={84} loading="lazy" className="h-20 w-full object-contain" />
                  <ArrowRight aria-hidden className="arrow size-[1.125rem] text-blue max-sm:hidden" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section className="wrap section grid gap-x-16 gap-y-6 lg:grid-cols-[1fr_2fr]">
        <h2 className="h2" data-reveal>Common questions</h2>
        <Faq list={[
          ["Why is there no API price list?", "Grade, documents and destination change what can be supplied. We confirm those first, and then quote for your exact requirement."],
          ["Can you supply pharmacopoeia grades?", "Name the pharmacopoeia you work to, such as IP, BP, USP or Ph. Eur. We tell you whether a source can meet it, with its certificate of analysis."],
          ["Do you provide DMF or CEP details?", "Those belong to the manufacturer of the API. Tell us if your filing needs them, and we will ask before we quote."],
          ["Do you sell APIs to the public?", "No. APIs are supplied to businesses that are allowed to handle them. We do not sell medicines and do not give medical advice."],
        ]} />
      </section>
      <Enquire title="Which API do you need?" text="Send the molecule, the standard you work to, the quantity and the destination." href="/request-a-quote?type=api" />
    </>
  )
}
