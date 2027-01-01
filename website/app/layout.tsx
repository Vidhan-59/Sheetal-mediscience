import type { Metadata, Viewport } from "next"
import { Plus_Jakarta_Sans } from "next/font/google"
import { Footer } from "@/components/footer"
import { Header } from "@/components/header"
import { JsonLd } from "@/components/json-ld"
import { site } from "@/lib/site"
import "./globals.css"

const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-jakarta", display: "swap" })

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name} | APIs and Pharma Intermediates, India`, template: `%s | ${site.name}` },
  description: site.description,
  robots: site.isLive ? undefined : { index: false, follow: false },
}
export const viewport: Viewport = { themeColor: "#0c2b45" }

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={jakarta.variable}>
      <body className="font-sans antialiased">
        <a href="#main" className="btn btn-primary fixed left-4 top-3 z-50 -translate-y-24 focus:translate-y-0">
          Skip to content
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "Organization",
            "@id": `${site.url}/#organization`,
            name: site.name,
            url: site.url,
            logo: `${site.url}/brand/icon-512.png`,
            email: site.email,
            telephone: site.people[0].phone,
            address: {
              "@type": "PostalAddress",
              streetAddress: site.address.street,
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
