import Link from "next/link"
import { families } from "@/lib/products"
import { nav, site } from "@/lib/site"

const link = "inline-block py-1.5 text-[#d5e6ef] underline-offset-4 hover:text-white hover:underline"

export function Footer() {
  const a = site.address
  return (
    <footer className="on-dark bg-navy-deep text-[#d5e6ef]">
      <div className="wrap grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1.4fr]">
        <div>
          <img src="/brand/header-on-dark.svg" alt={site.name} width={240} height={63} className="h-auto w-60" />
          <p className="mt-5 max-w-[32ch]">Pharma intermediates, synthesis catalysts and API sourcing from Ahmedabad, India.</p>
        </div>
        <nav aria-label="Product ranges">
          <p className="mb-2 font-bold text-white">Range</p>
          <ul>
            {families.map((f) => (
              <li key={f.slug}><Link className={link} href={`/products?range=${f.slug}`}>{f.name}</Link></li>
            ))}
            <li><Link className={link} href="/apis">APIs</Link></li>
          </ul>
        </nav>
        <nav aria-label="Company pages">
          <p className="mb-2 font-bold text-white">Company</p>
          <ul>
            {nav.slice(2).map((n) => (
              <li key={n.href}><Link className={link} href={n.href}>{n.label}</Link></li>
            ))}
            <li><Link className={link} href="/privacy">Privacy</Link></li>
          </ul>
        </nav>
        <div>
          <p className="mb-2 font-bold text-white">Contact</p>
          <ul>
            {site.people.map((p) => (
              <li key={p.digits}><a className={`${link} num`} href={`tel:+${p.digits}`}>{p.phone}</a> <span className="text-[#a9c1d1]">{p.name}</span></li>
            ))}
            <li><a className={link} href={`mailto:${site.email}`}>{site.email}</a></li>
          </ul>
          <address className="mt-3 max-w-[38ch] not-italic text-[#a9c1d1]">
            {a.street}, {a.city} {a.postalCode}, {a.state}, {a.country}
          </address>
        </div>
      </div>
      <div className="border-t border-navy-soft">
        <p className="wrap py-6 text-sm text-[#a9c1d1]">© {new Date().getFullYear()} {site.name}. Supplied to businesses only.</p>
      </div>
    </footer>
  )
}
