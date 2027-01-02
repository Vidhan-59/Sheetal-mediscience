import { groups, products } from "@/lib/catalogue"
import { guides } from "@/lib/guides"
import { addressLine, productPath, site } from "@/lib/site"

/** Plain summary of the site for AI assistants, made from the same data as the pages. See llmstxt.org. */
export const dynamic = "force-static"

export function GET() {
  const link = (name: string, path: string, note: string) => `- [${name}](${site.url}${path}): ${note}`
  const text = [
    `# ${site.name}`,
    `> ${site.name} is a supplier of pharma intermediates and APIs in Ahmedabad, Gujarat, India. It sells to API makers, formulators and laboratories, and quotes each order against the buyer's specification.`,
    `The GST and IEC registrations are in the name of ${site.firm.name}, a partnership firm established in ${site.firm.since}. No prices, stock levels or certifications are published. Grades are typical, and the specification is confirmed in each quotation.`,
    ...groups.map((g) => `## ${g.name}\n\n${products.filter((p) => p.group === g.key).map((p) => link(p.name, productPath(p.slug), [p.cas ? `CAS ${p.cas}` : "CAS number on request", p.formula, p.weight, p.grade && `assay ${p.grade} typical`, p.usedFor && `used to make ${p.usedFor.join(" and ").toLowerCase()}`].filter(Boolean).join(", "))).join("\n")}`),
    `## Company and ordering\n\n${[link("APIs on enquiry", "/apis", "what to send for an API quotation"), link("Quality and compliance", "/quality", "COA, SDS, method of analysis, GMP and DMF papers"), link("Supply and export", "/supply", `packing, EXW, FOB, CFR and CIF terms, and the ports ${site.ports.join(", ")}`), link("About", "/about", "partners, registrations and address"), link("Request a quote", "/request-a-quote", "enquiry form")].join("\n")}`,
    `## Guides\n\n${guides.map((g) => link(g.title, `/guides/${g.slug}`, g.lead)).join("\n")}`,
    `## Contact\n\n- Phone: ${site.people.map((p) => p.phone).join(", ")}\n- Email: ${site.email}\n- Address: ${addressLine}\n- Hours: ${site.hours}`,
  ].join("\n\n")
  return new Response(`${text}\n`, { headers: { "Content-Type": "text/plain; charset=utf-8" } })
}
