/**
 * Company facts, in one place. They are copied from the Sheetal Aromatics
 * website, as asked by the owner. The GST and IEC numbers are registered to
 * Sheetal Aromatics, and the pages say so.
 *
 * Certifications are not stated, because none have been confirmed.
 */
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "")

export const site = {
  name: "Sheetal Mediscience",
  tagline: "APIs and pharma intermediates",
  description:
    "Supplier of pharma intermediates and APIs in Ahmedabad, India, for omeprazole, lansoprazole, modafinil and more. Search by CAS number and request a quote.",
  url: siteUrl || "http://localhost:3000",
  /** Date of the last real change to the page texts. Shown to search engines in the sitemap. */
  updated: "2027-01-02",
  /** False until the real domain is set, so previews stay out of search engines. */
  isLive: Boolean(siteUrl),
  email: "info@sheetalmediscience.com",
  people: [
    { name: "Shailesh Shah", role: "Partner", phone: "+91 98241 69906", digits: "919824169906", whatsapp: true },
    { name: "Vidhan Shah", role: "Partner", phone: "+91 94260 05911", digits: "919426005911", whatsapp: false },
  ],
  address: {
    lines: ["A/7, Tirth Industrial Park 3A", "Old Ahmedabad Bhavnagar Highway", "Paldi Kankaj, Nr. Kamod Circle, Tal. Daskroi"],
    city: "Ahmedabad",
    postalCode: "382425",
    state: "Gujarat",
    country: "India",
  },
  hours: "Monday to Saturday, 9:00 AM to 6:00 PM IST",
  geo: { lat: 22.9097292, lng: 72.528589 },
  mapUrl: "https://maps.app.goo.gl/TjPKrPcCSKfzE6bz6",
  firm: {
    name: "Sheetal Aromatics",
    form: "Partnership firm",
    since: 2005,
    url: "https://www.sheetalaromatics.com",
    linkedin: "https://www.linkedin.com/company/sheetal-aromatic/",
  },
  gst: "24ABEFS0254K1Z9",
  iec: "0805014608",
  terms: ["EXW", "FOB", "CFR", "CIF"],
  ports: ["Mundra", "Kandla", "Hazira", "Nhava Sheva"],
} as const

export const addressLine = [...site.address.lines, `${site.address.city} ${site.address.postalCode}`, site.address.state, site.address.country].join(", ")
export const mapEmbed = `https://www.google.com/maps?q=${site.geo.lat},${site.geo.lng}&z=14&hl=en&output=embed`
export const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${site.geo.lat},${site.geo.lng}&travelmode=driving`

export const whatsappLink = (message: string) => `https://wa.me/${site.people[0].digits}?text=${encodeURIComponent(message)}`

export const productPath = (slug: string) => `/pharma-intermediates/${slug}`

/** Product list as a PDF. Made by printing the page /catalogue. See README.md. */
export const cataloguePdf = "/sheetal-mediscience-catalogue.pdf"

export const nav = [
  { href: "/pharma-intermediates", label: "Pharma intermediates" },
  { href: "/apis", label: "APIs" },
  { href: "/quality", label: "Quality" },
  { href: "/supply", label: "Supply" },
  { href: "/guides", label: "Guides" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
]
