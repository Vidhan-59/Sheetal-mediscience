import { Mail, MapPin, MessageCircle, Phone } from "lucide-react"
import { PageHead } from "@/components/page-head"
import { QuoteForm } from "@/components/quote-form"
import { pageMeta } from "@/lib/seo"
import { site, whatsappLink } from "@/lib/site"

export const metadata = pageMeta("/contact", "Contact", "Call, WhatsApp, email or visit Sheetal Mediscience in Ahmedabad, Gujarat, India.")

export default function ContactPage() {
  const a = site.address
  const row = "flex gap-4 border-b border-line py-5"
  const icon = "mt-1 size-5 shrink-0 text-green"
  return (
    <>
      <PageHead title="Contact us">{site.hours}. Closed on Sunday.</PageHead>
      <div className="wrap section grid gap-14 lg:grid-cols-[1fr_1.15fr] lg:gap-20">
        <ul className="self-start border-t-2 border-navy">
          {site.people.map((p) => (
            <li key={p.digits} className={row}><Phone aria-hidden className={icon} /><div><p className="font-bold text-navy">{p.name}</p><a className="link num" href={`tel:+${p.digits}`}>{p.phone}</a></div></li>
          ))}
          <li className={row}><MessageCircle aria-hidden className={icon} /><div><p className="font-bold text-navy">WhatsApp</p><a className="link num" href={whatsappLink(`Hello ${site.name}, I have an enquiry.`)} target="_blank" rel="noopener">{site.people[0].phone}</a></div></li>
          <li className={row}><Mail aria-hidden className={icon} /><div className="min-w-0"><p className="font-bold text-navy">Email</p><a className="link break-words" href={`mailto:${site.email}`}>{site.email}</a></div></li>
          <li className={row}><MapPin aria-hidden className={icon} /><div><p className="font-bold text-navy">Address</p><address className="max-w-[40ch] not-italic">{a.street}, {a.city} {a.postalCode}, {a.state}, {a.country}</address><a className="link mt-2 inline-block py-1" href={site.mapUrl} target="_blank" rel="noopener">Open in Google Maps</a></div></li>
        </ul>
        <section><h2 className="h2 mb-7">Send a message</h2><QuoteForm kind="general" /></section>
      </div>
    </>
  )
}
