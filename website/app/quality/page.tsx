import Link from "next/link"
import { ContactBand } from "@/components/contact-band"
import { PageHead } from "@/components/page-head"
import { pageMeta } from "@/lib/seo"

export const metadata = pageMeta("/quality", "COA, SDS and Shipping Documents", "Documents supplied with pharma intermediates: certificate of analysis, safety data sheet, method of analysis, certificate of origin and export paperwork.")

const quality = [
  ["Certificate of analysis (COA)", "Test results for the batch, set against the agreed specification."],
  ["Safety data sheet (SDS)", "Hazards, handling, storage and transport in the GHS 16-section format."],
  ["Method of analysis", "How each test is carried out, so your laboratory can repeat it."],
]
const shipping = [
  ["Commercial invoice and packing list", "Every export shipment."],
  ["Certificate of origin", "When your customs authority or bank asks for it."],
  ["Bill of lading or air waybill", "Sea or air freight, as agreed."],
  ["Dangerous goods declaration", "Materials classed as dangerous for transport."],
]
function Table({ rows }: { rows: string[][] }) {
  return (
    <dl className="mt-6 border-t-2 border-navy">
      {rows.map(([t, d]) => (
        <div key={t} className="grid gap-x-10 gap-y-1 border-b border-line py-5 md:grid-cols-[22rem_1fr]"><dt className="font-bold text-navy">{t}</dt><dd className="text-slate">{d}</dd></div>
      ))}
    </dl>
  )
}

export default function QualityPage() {
  return (
    <>
      <PageHead title="Documents for your quality team">Tell us which documents you need when you enquire. We confirm them before you place the order, not after.</PageHead>
      <div className="wrap section space-y-16">
        <section><h2 className="h2">Quality documents, on request</h2><Table rows={quality} /></section>
        <section><h2 className="h2">Shipping documents</h2><Table rows={shipping} /></section>
        <section className="max-w-[68ch]">
          <h2 className="h2">Testing before you commit</h2>
          <p className="mt-5">New buyers usually move from a sample to a trial lot, then to regular orders. Sample terms are agreed per enquiry, so include the specification you are testing against and your delivery address.</p>
          <p className="mt-4">Need something else, such as a residual solvent or nitrosamine statement? <Link className="link" href="/request-a-quote">Ask in your enquiry</Link> and we will tell you whether it can be provided.</p>
        </section>
      </div>
      <ContactBand />
    </>
  )
}
