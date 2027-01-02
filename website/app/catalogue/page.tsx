import type { Metadata } from "next"
import { Formula } from "@/components/formula"
import { groups, products } from "@/lib/catalogue"
import { materialImg, structureImg } from "@/lib/images"
import { site } from "@/lib/site"

/** Print this page to make the PDF catalogue. See README.md. Not linked, and kept out of search engines. */
export const metadata: Metadata = { title: `Product catalogue | ${site.name}`, robots: { index: false, follow: false } }

const sheet = "relative mx-auto flex h-[297mm] w-[210mm] flex-col overflow-hidden not-last:break-after-page"
const host = site.url.replace(/^https?:\/\//, "")

export default function CataloguePage() {
  const a = site.address
  return (
    <div className="bg-slate/20 py-28 text-[10.5pt] leading-normal print:bg-white print:p-0">
      <style>{"@page { size: A4; margin: 0 } html, body { -webkit-print-color-adjust: exact; print-color-adjust: exact }"}</style>

      <section className={`${sheet} bg-white`}>
        <div className="p-[16mm]"><img src="/brand/header.svg" alt={site.name} className="w-[64mm]" /></div>
        <img src={materialImg("2-mercapto-5-methoxybenzimidazole").src.replace("-800", "-1200")} alt="" className="h-[138mm] w-full object-cover object-[50%_60%]" />
        <div className="flex flex-1 flex-col bg-navy p-[16mm] text-white">
          <h1 className="text-[32pt] leading-tight !text-white">Product catalogue</h1>
          <p className="mt-[2mm] text-[14pt] text-pale">Pharma intermediates, and APIs on enquiry</p>
          <p className="mt-auto font-medium">{host}</p>
        </div>
      </section>

      <section className={`${sheet} bg-white p-[14mm]`}>
        <h2 className="text-[22pt]">Pharma intermediates</h2>
        {groups.map((g) => (
          <div key={g.key} className="mt-[5mm]">
            <h3 className="border-b border-navy pb-[1.5mm] text-[12pt]">{g.name}</h3>
            {products.filter((p) => p.group === g.key).map((p) => (
              <div key={p.slug} className="grid grid-cols-[27mm_1fr_29mm_33mm] items-center gap-[4mm] border-b border-line py-[1.7mm] leading-snug">
                <span className="grid h-[19mm] place-items-center">{p.molecule ? <img src={structureImg(p.slug, true)} alt="" className="max-h-[19mm] w-full object-contain" /> : <span className="text-center text-[8.5pt] text-slate">Structure confirmed with you</span>}</span>
                <span><strong className="block text-[11pt] text-navy">{p.name}</strong><span className="text-[9.5pt] text-slate">{p.usedFor ? `Documented for ${p.usedFor.join(" and ").toLowerCase()}` : "Amine side-chain intermediate"}</span></span>
                <span className="text-[9.5pt]"><span className="num block font-semibold text-navy">{p.cas ?? "On enquiry"}</span>CAS number</span>
                <span className="text-[9.5pt]">{p.formula ? <><span className="block font-semibold text-navy"><Formula text={p.formula} /></span>{p.weight}</> : "To be confirmed"}<span className="block">{p.grade ? `Assay ${p.grade} typical` : "Assay as agreed"}</span></span>
              </div>
            ))}
          </div>
        ))}
        <p className="mt-auto text-[8.5pt] text-slate">Reference data. Grades are typical, and the specification for each order is confirmed in the quotation. For further manufacture only. Not for human or animal use.</p>
      </section>

      <section className={`${sheet} bg-white`}>
        <div className="p-[14mm]">
          <h2 className="text-[22pt]">APIs on enquiry</h2>
          <p className="mt-[3mm] max-w-[150mm]">We take API enquiries one molecule at a time. Send the name, salt form, CAS number and the pharmacopoeia you work to. We confirm availability and documents before we quote.</p>
          <div className="mt-[9mm] grid grid-cols-2 gap-[12mm]">
            {[
              ["For an exact quote, send", ["CAS number and the name you use", "Required grade, assay and impurity limits", "Quantity for the trial and for regular orders", "Destination country and delivery term", "Documents your quality team needs"]],
              ["Documents on request", ["Certificate of analysis for the batch", "Safety data sheet", "Method of analysis", "Certificate of origin", "Invoice, packing list, bill of lading or air waybill"]],
            ].map(([t, list]) => (<div key={t as string}><h3 className="text-[13pt]">{t}</h3><ul className="mt-[2mm] border-b border-line">{(list as string[]).map((x) => <li key={x} className="border-t border-line py-[2mm]">{x}</li>)}</ul></div>))}
          </div>
          <h3 className="mt-[9mm] text-[13pt]">Packing and delivery</h3>
          <p className="mt-[2mm]">Lined bags, or fibre drums with an inner liner. Terms: EXW Ahmedabad, FOB Indian port, CFR or CIF to your port. Ports: {site.ports.join(", ")}.</p>
        </div>
        <div className="mt-auto bg-navy p-[14mm] text-white">
          <h2 className="text-[22pt] !text-white">Request a quote</h2>
          <div className="mt-[5mm] grid grid-cols-2 gap-[12mm]">
            <p>{site.people.map((p) => <span key={p.digits} className="block"><span className="num text-[13pt] font-semibold">{p.phone}</span> {p.name}</span>)}<span className="mt-[3mm] block">{site.email}</span><span className="block">{host}</span></p>
            <address className="not-italic">{a.lines.map((l) => <span key={l} className="block">{l}</span>)}{a.city} {a.postalCode}, {a.state}, {a.country}<span className="mt-[3mm] block text-pale">GST {site.gst}, IEC {site.iec}<br />registered to {site.firm.name}</span></address>
          </div>
        </div>
      </section>
    </div>
  )
}
