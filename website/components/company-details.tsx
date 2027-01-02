import Link from "next/link"
import { CopyButton } from "@/components/copy-button"
import { directionsUrl, site } from "@/lib/site"

/** Registration, address and trade terms, set as one sheet that buyers can copy from. */
export function CompanyDetails() {
  const a = site.address
  return (
    <section className="border-t border-line bg-mist">
      <div className="wrap section">
        <h2 className="h2" data-reveal>Company details</h2>
        <div className="mt-8 grid gap-x-14 lg:grid-cols-2" data-reveal>
          <dl>
            <div className="data-row"><dt className="font-semibold text-navy">GST number</dt><dd className="flex items-center gap-1"><span className="num">{site.gst}</span><CopyButton value={site.gst} label="GST number" className="-my-1.5" /></dd></div>
            <div className="data-row"><dt className="font-semibold text-navy">IEC code</dt><dd className="flex items-center gap-1"><span className="num">{site.iec}</span><CopyButton value={site.iec} label="IEC code" className="-my-1.5" /></dd></div>
            <div className="data-row"><dt className="font-semibold text-navy">Registered firm</dt><dd>{site.firm.name}, {site.firm.form.toLowerCase()}, established {site.firm.since}. The GST and IEC registrations are in this name.</dd></div>
            <div className="data-row"><dt className="font-semibold text-navy">Partners</dt><dd>{site.people.map((p) => p.name).join(" and ")}</dd></div>
          </dl>
          <dl className="max-lg:border-b max-lg:border-line">
            <div className="data-row">
              <dt className="font-semibold text-navy">Address</dt>
              <dd>
                <address className="not-italic">{a.lines.map((l) => <span key={l} className="block">{l}</span>)}<span className="block">{a.city} {a.postalCode}, {a.state}, {a.country}</span></address>
                <a className="link mt-1 inline-block py-1" href={directionsUrl} target="_blank" rel="noopener">Get directions</a>
              </dd>
            </div>
            <div className="data-row"><dt className="font-semibold text-navy">Hours</dt><dd>{site.hours}</dd></div>
            <div className="data-row"><dt className="font-semibold text-navy">Delivery terms</dt><dd>EXW Ahmedabad, FOB Indian port, CFR or CIF to your port. <Link className="link" href="/supply">How we export</Link></dd></div>
            <div className="data-row"><dt className="font-semibold text-navy">Ports</dt><dd>{site.ports.join(", ")}</dd></div>
          </dl>
        </div>
      </div>
    </section>
  )
}
