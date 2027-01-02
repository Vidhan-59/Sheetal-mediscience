import Link from "next/link"
import { Enquire } from "@/components/enquire"
import { PageHead } from "@/components/page-head"
import { Rows } from "@/components/rows"
import { scenes } from "@/lib/images"
import { pageMeta } from "@/lib/seo"
import { site } from "@/lib/site"

export const metadata = pageMeta("/supply", "Pharma Intermediates Exporter: Packing and Terms", "Pharma intermediates exporter in Ahmedabad, India. Sourcing to your specification, packing, EXW, FOB, CFR and CIF terms, and papers. Request a quote.", "supply")

const terms: [string, string][] = [
  ["EXW Ahmedabad", "You collect from us and arrange the freight."],
  ["FOB Indian port", "We deliver on board at the Indian port. You arrange the sea freight."],
  ["CFR your port", "We pay the freight to your port. You arrange insurance."],
  ["CIF your port", "We pay the freight and insurance to your port."],
]

export default function SupplyPage() {
  return (
    <>
      <PageHead title="Supply, packing and export" path={[["Supply and export", "/supply"]]} picture={scenes.warehouse} focus="30% 50%">
        How we source and ship pharma intermediates and APIs. Port, packing and papers are settled for each order, before you confirm it.
      </PageHead>
      <section className="wrap section grid gap-x-16 gap-y-6 lg:grid-cols-[1fr_2fr]">
        <h2 className="h2" data-reveal>What we can do for you</h2>
        <div data-reveal><Rows rows={[
          ["Source to your specification", "We work from your assay, impurity and moisture limits, and tell you early if a limit cannot be met."],
          ["Start small", "A sample or a trial lot first, then regular orders once your laboratory has approved the material."],
          ["Find what is not listed", "Send the CAS number of the intermediate or API. We check whether it can be sourced before you commit to anything."],
          ["Pack and label", "Pack sizes, liners and labels are agreed for each order."],
        ]} /></div>
      </section>
      <section className="border-y border-line bg-mist">
        <div className="wrap section grid gap-x-14 gap-y-12 lg:grid-cols-2">
          <div data-reveal><h2 className="h2 mb-5">Delivery terms</h2><Rows rows={terms} /></div>
          <div data-reveal>
            <h2 className="h2 mb-5">Ports</h2>
            <Rows rows={[["Mundra", "Gujarat"], ["Kandla (Deendayal)", "Gujarat"], ["Hazira", "Gujarat"], ["Nhava Sheva (JNPT)", "Maharashtra"]]} />
            <p className="small mt-3 text-slate">The port is chosen for each order by vessel schedule, product and destination.</p>
          </div>
        </div>
      </section>
      <section className="wrap section grid gap-x-16 gap-y-6 lg:grid-cols-[1fr_2fr]">
        <h2 className="h2" data-reveal>Packing and papers</h2>
        <div data-reveal><Rows rows={[
          ["Powders and solids", "Lined bags, or fibre drums with an inner liner. Export loads are palletised and stretch-wrapped."],
          ["Dangerous goods", "UN-certified packaging with the transport declaration, when the safety data sheet calls for it."],
          ["With every export shipment", "Commercial invoice, packing list, and bill of lading or air waybill."],
          ["On request", <>Certificate of origin, certificate of analysis, safety data sheet and method of analysis. <Link key="q" className="link" href="/quality">Quality documents</Link></>],
          ["Registration", <>IEC <span key="i" className="num">{site.iec}</span> and GST <span key="g" className="num">{site.gst}</span>, registered to {site.firm.name}. <Link key="l" className="link" href="/about#company">Company details</Link></>],
        ]} /></div>
      </section>
      <Enquire text="Tell us the product, quantity and your delivery port. We reply with what we can supply, and a quotation." />
    </>
  )
}
