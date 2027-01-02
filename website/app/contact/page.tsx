import { CompanyDetails } from "@/components/company-details"
import { Enquire } from "@/components/enquire"
import { JsonLd } from "@/components/json-ld"
import { PageHead } from "@/components/page-head"
import { QuoteForm } from "@/components/quote-form"
import { pageMeta } from "@/lib/seo"
import { directionsUrl, mapEmbed, site, whatsappLink } from "@/lib/site"

export const metadata = pageMeta("/contact", "Contact Sheetal Mediscience, Ahmedabad", "Contact Sheetal Mediscience in Ahmedabad, India, by phone, WhatsApp, email or form. Address, map and hours. Ask for a quote for an intermediate or API.")

export default function ContactPage() {
  const a = site.address
  const row = "border-t border-line py-4"
  const big = "text-lg font-semibold text-navy underline decoration-transparent underline-offset-4 transition-colors hover:decoration-blue"
  return (
    <>
      <PageHead title="Contact us" path={[["Contact", "/contact"]]}>{site.hours}. Closed on Sunday.</PageHead>
      <div className="wrap section grid gap-x-16 gap-y-12 lg:grid-cols-[1fr_1.2fr]">
        <div><h2 className="h2 mb-6">Phone, email and address</h2><ul className="border-b border-line">
          {site.people.map((p) => (<li key={p.digits} className={row}><p className="text-slate">{p.name}</p><a className={`${big} num`} href={`tel:+${p.digits}`}>{p.phone}</a></li>))}
          <li className={row}><p className="text-slate">WhatsApp</p><a className={`${big} num`} href={whatsappLink(`Hello ${site.name}, I have an enquiry.`)} target="_blank" rel="noopener">{site.people[0].phone}</a></li>
          <li className={row}><p className="text-slate">Email</p><a className={`${big} break-words`} href={`mailto:${site.email}`}>{site.email}</a></li>
          <li className={row}>
            <p className="text-slate">Address</p>
            <address className="mt-1 not-italic">{a.lines.map((l) => <span key={l} className="block">{l}</span>)}<span className="block">{a.city} {a.postalCode}, {a.state}, {a.country}</span></address>
            <p className="mt-3 flex flex-wrap gap-x-6"><a className="link py-1" href={directionsUrl} target="_blank" rel="noopener">Get directions</a><a className="link py-1" href={site.mapUrl} target="_blank" rel="noopener">Open in Google Maps</a></p>
          </li>
        </ul></div>
        <section><h2 className="h2 mb-6">Send a message</h2><QuoteForm kind="general" /></section>
      </div>
      <iframe title={`Map of ${site.name} in Ahmedabad`} src={mapEmbed} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="block h-[min(28rem,60svh)] w-full border-0 bg-tint" />
      <CompanyDetails />
      <Enquire />
      <JsonLd data={{ "@context": "https://schema.org", "@type": "ContactPage", name: `Contact ${site.name}`, url: `${site.url}/contact`, about: { "@id": `${site.url}/#organization` } }} />
    </>
  )
}
