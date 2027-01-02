import type { Metadata, Viewport } from "next"
import { IBM_Plex_Sans } from "next/font/google"
import { Footer } from "@/components/footer"
import { Header } from "@/components/header"
import { JsonLd } from "@/components/json-ld"
import { Motion } from "@/components/motion"
import { groups, products } from "@/lib/catalogue"
import { shareImg } from "@/lib/images"
import { site } from "@/lib/site"
import "./globals.css"

const plex = IBM_Plex_Sans({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-plex", display: "swap" })

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: `Pharma Intermediates and API Supplier | ${site.name}`,
  description: site.description,
  // Proof of ownership for Google Search Console and Bing Webmaster Tools. Not secret. Left out while empty.
  verification: { google: process.env.GOOGLE_SITE_VERIFICATION || undefined, other: process.env.BING_SITE_VERIFICATION ? { "msvalidate.01": process.env.BING_SITE_VERIFICATION } : undefined },
  robots: site.isLive ? undefined : { index: false, follow: false },
  openGraph: { images: [{ url: shareImg("home"), width: 1200, height: 630 }] },
}
export const viewport: Viewport = { themeColor: "#0c2b45" }

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={plex.variable} suppressHydrationWarning>
      <body className="font-sans antialiased">
        {/* Movement styles only apply once scripts run, so nothing stays hidden without them. */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
        <a href="#main" className="no-print btn btn-primary fixed left-4 top-3 z-[60] -translate-y-24 focus:translate-y-0">Skip to content</a>
        <Header groups={groups.map((g) => ({ name: g.name, products: products.filter((p) => p.group === g.key).map(({ slug, name, cas }) => ({ slug, name, cas })) }))} />
        <main id="main" tabIndex={-1} className="outline-none">{children}</main>
        <Footer />
        <Motion />
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": ["Organization", "LocalBusiness"],
            "@id": `${site.url}/#organization`,
            name: site.name,
            url: site.url,
            description: site.description,
            slogan: site.tagline,
            logo: `${site.url}/brand/icon-512.png`,
            email: site.email,
            image: `${site.url}${shareImg("home")}`,
            telephone: site.people[0].phone,
            openingHours: "Mo-Sa 09:00-18:00",
            taxID: site.gst,
            identifier: { "@type": "PropertyValue", propertyID: "IEC", name: "Importer Exporter Code", value: site.iec },
            parentOrganization: { "@type": "Organization", name: site.firm.name, url: site.firm.url, foundingDate: String(site.firm.since), sameAs: [site.firm.linkedin] },
            knowsAbout: ["Pharma intermediates", "Active pharmaceutical ingredients", ...products.map((p) => (p.cas ? `${p.name} (CAS ${p.cas})` : p.name))],
            contactPoint: site.people.map((p) => ({ "@type": "ContactPoint", contactType: "sales", name: p.name, telephone: p.phone })),
            hasMap: site.mapUrl,
            geo: { "@type": "GeoCoordinates", latitude: site.geo.lat, longitude: site.geo.lng },
            address: {
              "@type": "PostalAddress",
              streetAddress: site.address.lines.join(", "),
              addressLocality: site.address.city,
              postalCode: site.address.postalCode,
              addressRegion: site.address.state,
              addressCountry: "IN",
            },
          }}
        />
      </body>
    </html>
  )
}
