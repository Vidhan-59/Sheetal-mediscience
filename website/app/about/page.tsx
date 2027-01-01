import { ContactBand } from "@/components/contact-band"
import { PageHead } from "@/components/page-head"
import { pageMeta } from "@/lib/seo"
import { site } from "@/lib/site"

export const metadata = pageMeta("/about", "About Us", "Sheetal Mediscience supplies pharma intermediates, synthesis catalysts and APIs to buyer specification from Ahmedabad, Gujarat, India.")

const principles = [
  ["We say what we can supply", "If we cannot deliver a grade or quantity reliably, we tell you at the enquiry stage."],
  ["We work from your specification", "We quote against your assay and impurity limits, not the nearest thing available."],
  ["You deal with the same people", "Your enquiry is answered by the people who source the material."],
  ["Documents are part of the product", "COA, SDS and export paperwork are confirmed before the order."],
]

export default function AboutPage() {
  return (
    <>
      <PageHead title="A pharma supplier you can speak to directly">{site.name} supplies pharma intermediates, synthesis catalysts and APIs to manufacturers and laboratories. We are based in Ahmedabad, Gujarat.</PageHead>
      <section className="wrap section">
        <h2 className="h2">How we work</h2>
        <dl className="mt-10 grid gap-x-16 gap-y-10 md:grid-cols-2">
          {principles.map(([t, d]) => (<div key={t}><dt className="h3">{t}</dt><dd className="mt-2 max-w-[48ch] text-slate">{d}</dd></div>))}
        </dl>
      </section>
      <section className="border-t border-line">
        <div className="wrap section grid gap-12 md:grid-cols-2 md:gap-16">
          <div>
            <h2 className="h2">Who you will talk to</h2>
            <ul className="mt-6">
              {site.people.map((p) => (
                <li key={p.digits} className="flex flex-wrap items-baseline justify-between gap-x-6 border-b border-line py-4">
                  <span className="h3">{p.name}</span><a className="link num" href={`tel:+${p.digits}`}>{p.phone}</a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="h2">Alongside Sheetal Aromatics</h2>
            <p className="mt-6">We work alongside {site.sister.name}, an Ahmedabad supplier and exporter of aromatic and specialty chemicals. {site.name} focuses on pharma.</p>
            <p className="mt-4"><a className="link" href={site.sister.url}>Visit sheetalaromatics.com</a></p>
          </div>
        </div>
      </section>
      <ContactBand />
    </>
  )
}
