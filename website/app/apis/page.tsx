import Link from "next/link"
import { ContactBand } from "@/components/contact-band"
import { PageHead } from "@/components/page-head"
import { products } from "@/lib/products"
import { pageMeta } from "@/lib/seo"

export const metadata = pageMeta("/apis", "API Sourcing Enquiries", "Send an API enquiry with the molecule, CAS number and pharmacopoeia you work to. We confirm availability and documents before quoting.")

const details = [
  ["Molecule", "API name, salt or hydrate form, and CAS number.", "Salt forms of one API have different CAS numbers."],
  ["Standard", "IP, BP, USP, Ph. Eur. or your in-house specification.", "Test limits differ between pharmacopoeias."],
  ["Physical needs", "Particle size, polymorph or bulk density, if they matter.", "These affect how the API behaves in your formulation."],
  ["Documents", "COA, method of analysis, GMP certificate, DMF or CEP status.", "Your quality team needs them to approve a source."],
  ["Quantity", "Sample, trial lot and regular volume.", "Each is quoted differently."],
  ["Destination", "Country of use and delivery port or city.", "Import rules for APIs depend on the country."],
]

export default function ApisPage() {
  const linked = products.filter((p) => p.usedFor)
  return (
    <>
      <PageHead title="Active pharmaceutical ingredients">
        <p>We handle each API enquiry individually. Tell us the molecule and the standard you work to. We confirm availability and documents before you receive a price.</p>
        <Link href="/request-a-quote?type=api" className="btn btn-primary mt-7">Send an API enquiry</Link>
      </PageHead>
      <section className="wrap section">
        <h2 className="h2">What we need to quote an API</h2>
        <dl className="mt-8 border-t-2 border-navy">
          {details.map(([t, what, why]) => (
            <div key={t} className="grid gap-x-10 gap-y-1 border-b border-line py-5 md:grid-cols-[12rem_1fr_1fr]">
              <dt className="h3">{t}</dt><dd>{what}</dd><dd className="text-slate">{why}</dd>
            </div>
          ))}
        </dl>
      </section>
      <section className="wrap pb-20 md:pb-28">
        <h2 className="h2">Making the API yourself?</h2>
        <p className="lead mt-3">These intermediates are documented in routes to the APIs below.</p>
        <ul className="mt-8 grid gap-5 md:grid-cols-2">
          {linked.map((p) => (
            <li key={p.slug} className="relative flex min-w-0 flex-col gap-4 sm:flex-row sm:items-center sm:gap-5 rounded-box border border-line p-5 hover:bg-mist">
              <img src={`/structures/${p.slug}.svg`} alt="" width={480} height={360} loading="lazy" className="h-28 w-36 shrink-0 object-contain object-left sm:object-center" />
              <div className="min-w-0 break-words">
                <h3 className="h3">{p.usedFor!.join(" and ")}</h3>
                <p className="mt-1 text-slate">from <Link href={`/products/${p.slug}`} className="link after:absolute after:inset-0">{p.name}</Link></p>
              </div>
            </li>
          ))}
        </ul>
      </section>
      <ContactBand />
    </>
  )
}
