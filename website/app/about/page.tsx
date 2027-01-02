import { CompanyDetails } from "@/components/company-details"
import { Enquire } from "@/components/enquire"
import { PageHead } from "@/components/page-head"
import { Rows } from "@/components/rows"
import { pageMeta } from "@/lib/seo"
import { site, whatsappLink } from "@/lib/site"

export const metadata = pageMeta("/about", "About Sheetal Mediscience, Ahmedabad", "Sheetal Mediscience is a pharma raw material supplier in Ahmedabad, India, for intermediates and APIs. See who you deal with, then request a quote.")

const principles: [string, string][] = [
  ["We say what we can supply", "If we cannot deliver a grade or quantity reliably, we tell you at the enquiry stage."],
  ["We work from your specification", "We quote against your assay and impurity limits, not the nearest thing available."],
  ["You deal with the same people", "Your enquiry is answered by the people who source the material."],
  ["Documents are part of the product", "COA, safety data sheet and export papers are confirmed before the order."],
]

export default function AboutPage() {
  return (
    <>
      <PageHead title="A pharma supplier you can speak to directly" path={[["About", "/about"]]}>
        {site.name} is a pharma raw material supplier for two things only: pharma intermediates and APIs. We work from Ahmedabad in Gujarat, one of India’s main centres for medicine making.
      </PageHead>
      <section className="wrap section grid gap-x-16 gap-y-8 lg:grid-cols-[1fr_2fr]">
        <h2 className="h2" data-reveal>How we work</h2>
        <div data-reveal><Rows rows={principles} /></div>
      </section>
      <section className="border-t border-line">
        <div className="wrap section grid gap-x-16 gap-y-12 lg:grid-cols-2">
          <div data-reveal>
            <h2 className="h2">Who you will talk to</h2>
            <ul className="mt-5 border-b border-line">
              {site.people.map((p) => (
                <li key={p.digits} className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-t border-line py-4">
                  <span><span className="block font-semibold text-navy">{p.name}</span><span className="text-slate">{p.role}</span></span>
                  <span className="flex flex-wrap gap-x-5"><a className="link num py-1" href={`tel:+${p.digits}`}>{p.phone}</a>{p.whatsapp && <a className="link py-1" href={whatsappLink(`Hello ${site.name}, I have an enquiry.`)} target="_blank" rel="noopener">WhatsApp</a>}</span>
                </li>
              ))}
            </ul>
          </div>
          <div data-reveal>
            <h2 className="h2">The firm behind it</h2>
            <p className="mt-5 max-w-[60ch]">{site.name} is run from the same address as {site.firm.name}, a partnership firm that has traded chemicals from Ahmedabad since {site.firm.since}. The GST and IEC registrations are in that firm’s name. {site.name} deals only in materials for making medicines.</p>
            <p className="mt-4 flex flex-wrap gap-x-7 gap-y-2"><a className="link" href={site.firm.url}>sheetalaromatics.com</a><a className="link" href={site.firm.linkedin} target="_blank" rel="noopener">{site.firm.name} on LinkedIn</a></p>
          </div>
        </div>
      </section>
      <div id="company"><CompanyDetails /></div>
      <Enquire />
    </>
  )
}
