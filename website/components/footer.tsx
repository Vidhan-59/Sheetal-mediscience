import Link from "next/link"
import { products } from "@/lib/catalogue"
import { cataloguePdf, nav, productPath, site, whatsappLink } from "@/lib/site"

const link = "inline-block py-1 text-pale underline-offset-4 transition-colors hover:text-white hover:underline"
const head = "mb-2 font-semibold text-white"

export function Footer() {
  const a = site.address
  return (
    <footer className="no-print on-dark bg-deep text-pale">
      <div className="wrap grid gap-x-12 gap-y-10 pb-12 pt-14 md:grid-cols-2 lg:grid-cols-[1.1fr_1.5fr_.8fr_1.4fr]">
        <div>
          <img src="/brand/header-on-dark.svg" alt={site.name} width={260} height={69} loading="lazy" className="h-auto w-[15rem]" />
          <p className="mt-6 max-w-[28ch]">Pharma intermediates and APIs, supplied from Ahmedabad, India.</p>
        </div>
        <nav aria-label="Products">
          <p className={head}>Products</p>
          <ul>
            {products.map((p) => (<li key={p.slug}><Link className={link} href={productPath(p.slug)}>{p.name}</Link></li>))}
            <li><Link className={link} href="/apis">APIs on enquiry</Link></li>
          </ul>
        </nav>
        <nav aria-label="Company pages">
          <p className={head}>Company</p>
          <ul>
            {nav.slice(2).map((n) => (<li key={n.href}><Link className={link} href={n.href}>{n.label}</Link></li>))}
            <li><Link className={link} href="/request-a-quote">Request a quote</Link></li>
            <li><a className={link} href={cataloguePdf} download>Catalogue (PDF)</a></li>
          </ul>
        </nav>
        <div>
          <p className={head}>Contact</p>
          <ul>
            {site.people.map((p) => (<li key={p.digits}><a className={`${link} num`} href={`tel:+${p.digits}`}>{p.phone}</a> {p.name}</li>))}
            <li><a className={link} href={whatsappLink(`Hello ${site.name}, I have an enquiry.`)} target="_blank" rel="noopener">WhatsApp</a></li>
            <li><a className={`${link} break-words`} href={`mailto:${site.email}`}>{site.email}</a></li>
          </ul>
          <address className="mt-4 not-italic leading-relaxed">
            {a.lines.map((l) => (<span key={l} className="block">{l}</span>))}
            <span className="block">{a.city} {a.postalCode}, {a.state}, {a.country}</span>
          </address>
        </div>
      </div>
      <div className="wrap">
        <div className="flex flex-wrap justify-between gap-x-10 gap-y-3 border-t border-white/15 py-7 text-[.9375rem]">
          <p>GST <span className="num text-white">{site.gst}</span> and IEC <span className="num text-white">{site.iec}</span>, registered to {site.firm.name}</p>
          <p className="flex flex-wrap gap-x-6">
            <span>© {new Date().getFullYear()} {site.name}</span>
            <Link className="underline-offset-4 hover:text-white hover:underline" href="/privacy">Privacy</Link>
            <Link className="underline-offset-4 hover:text-white hover:underline" href="/terms">Terms and disclaimer</Link>
          </p>
        </div>
      </div>
    </footer>
  )
}
