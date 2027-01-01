/**
 * Company facts, in one place. Contact details come from the Sheetal Aromatics
 * website, as asked by the owner.
 *
 * Not stated on the site, because they are not confirmed for Sheetal Mediscience:
 * GST and IEC numbers, year established, certifications, and its list of APIs.
 */
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "")

export const site = {
  name: "Sheetal Mediscience",
  tagline: "APIs and pharma intermediates",
  description:
    "Pharma intermediates, synthesis catalysts and API sourcing from Ahmedabad, India. Search by name or CAS number and request a quotation to your specification.",
  url: siteUrl || "http://localhost:3000",
  /** False until the real domain is set, so previews stay out of search engines. */
  isLive: Boolean(siteUrl),
  email: "info@sheetalaromatics.com",
  people: [
    { name: "Shailesh Shah", phone: "+91 98241 69906", digits: "919824169906", whatsapp: true },
    { name: "Vidhan Shah", phone: "+91 94260 05911", digits: "919426005911", whatsapp: false },
  ],
  address: {
    street: "A/7, Tirth Industrial Park 3A, Old Ahmedabad Bhavnagar Highway, Paldi Kankaj, Nr. Kamod Circle, Tal. Daskroi",
    city: "Ahmedabad",
    postalCode: "382425",
    state: "Gujarat",
    country: "India",
  },
  hours: "Monday to Saturday, 9:00 AM to 6:00 PM IST",
  mapUrl: "https://maps.app.goo.gl/TjPKrPcCSKfzE6bz6",
  sister: { name: "Sheetal Aromatics", url: "https://www.sheetalaromatics.com" },
} as const

export const whatsappLink = (message: string) =>
  `https://wa.me/${site.people[0].digits}?text=${encodeURIComponent(message)}`

export const mailLink = (subject: string, body = "") =>
  `mailto:${site.email}?subject=${encodeURIComponent(subject)}${body ? `&body=${encodeURIComponent(body)}` : ""}`

export const nav = [
  { href: "/products", label: "Products" },
  { href: "/apis", label: "APIs" },
  { href: "/quality", label: "Documents" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
]
