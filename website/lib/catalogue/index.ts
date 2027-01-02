import { intermediates } from "./intermediates"

export type GroupKey = "benzimidazoles" | "diphenyl" | "acids"

/**
 * One pharma intermediate. Identifiers come from the company's verified catalogue.
 * Leave a field out rather than guess. Never add price, stock or certifications here.
 */
export interface Product {
  slug: string
  name: string
  abbreviation?: string
  group: GroupKey
  /** Search engine description: 140 to 155 characters. */
  description: string
  /** One sentence under the product name. */
  summary: string
  /** Overview paragraphs, 100 to 150 words together. */
  overview: string[]
  cas?: string
  ec?: string
  formula?: string
  weight?: string
  /** Typical only. The final specification is agreed per order. */
  grade?: string
  synonyms?: string[]
  applications: string[]
  /** APIs whose published routes use this material. */
  usedFor?: string[]
  storage: string
  hazard?: string
  /** Extra line under "Regulatory status", if this product needs one. */
  regulatory?: string
  faqs: [question: string, answer: string][]
  /** Two closest products. */
  related: [string, string]
  /** Has a 3D model (molecules.json), a studio picture and a structure drawing. */
  molecule?: boolean
  /** Describes the illustration in public/images/materials. */
  photoAlt: string
}

export const groups: { key: GroupKey; name: string; text: string }[] = [
  { key: "benzimidazoles", name: "Benzimidazole thiols", text: "The benzimidazole half of omeprazole, esomeprazole, lansoprazole and rabeprazole. The sulphur atom is where the second half is joined." },
  { key: "diphenyl", name: "Diphenyl building blocks", text: "Two phenyl rings on one carbon, with a nitrile, an acid, a bromide or an amide for the next step." },
  { key: "acids", name: "Acids and side chains", text: "Smaller pieces that are joined to an API as an ester or an amine side chain." },
]

export const products: Product[] = intermediates
export const getProduct = (slug: string) => products.find((p) => p.slug === slug)

/** What the browser needs to search and draw a card. Keeps the long texts off the phone. */
export interface Item {
  slug: string
  name: string
  cas?: string
  formula?: string
  /** Last line on a card. */
  line: string
  molecule?: boolean
  /** Lower-case text that the search looks through. */
  find: string
}

const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9]/g, "")

export const toItem = (p: Product): Item => ({
  slug: p.slug,
  name: p.name,
  cas: p.cas,
  formula: p.formula,
  line: p.usedFor ? `Used for ${p.usedFor[0].toLowerCase()}` : "CAS number confirmed with you",
  molecule: p.molecule,
  find: [p.name, p.abbreviation, p.cas, p.formula, ...(p.synonyms ?? []), ...(p.usedFor ?? [])].filter(Boolean).map((s) => norm(s!)).join("|"),
})

export const items: Item[] = products.map(toItem)
