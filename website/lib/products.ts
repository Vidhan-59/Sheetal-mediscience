/**
 * Product list. Identifiers (CAS, formula, weight, grade, melting point) come from
 * the verified Sheetal Aromatics catalogue and were re-checked against PubChem.
 * Leave a field out rather than guess. Never add price, stock or certifications here.
 */
export type FamilySlug = "intermediates" | "catalysts" | "excipients"

export interface Product {
  slug: string
  name: string
  abbreviation?: string
  family: FamilySlug
  summary: string
  cas?: string
  formula?: string
  weight?: string
  /** Indicative only. The final specification is confirmed per order. */
  grade?: string
  form?: string
  appearance?: string
  meltingPoint?: string
  synonyms: string[]
  uses: string[]
  /** APIs this material is documented as an intermediate for. */
  usedFor?: string[]
  storage?: string
  hazard?: string
}

export const families: { slug: FamilySlug; name: string; description: string }[] = [
  {
    slug: "intermediates",
    name: "Pharma intermediates",
    description: "Benzimidazole and diphenyl building blocks for API synthesis.",
  },
  {
    slug: "catalysts",
    name: "Catalysts and reagents",
    description: "Quaternary ammonium and phosphonium salts for phase transfer and Wittig steps.",
  },
  {
    slug: "excipients",
    name: "Excipients",
    description: "Preservatives, humectants and solvents for finished formulations.",
  },
]

export const products: Product[] = [
  {
    slug: "2-mercapto-5-methoxybenzimidazole",
    name: "2-Mercapto-5-Methoxybenzimidazole",
    abbreviation: "MMBI",
    family: "intermediates",
    summary: "The methoxy benzimidazole core documented in published routes to omeprazole and esomeprazole.",
    cas: "37052-78-1",
    formula: "C8H8N2OS",
    weight: "180.23 g/mol",
    form: "Solid",
    synonyms: [
      "5-Methoxy-2-mercaptobenzimidazole",
      "2-Mercapto-5-methoxy-1H-benzimidazole",
      "5-Methoxy-1H-benzimidazole-2-thiol",
      "5-Methoxy-2-benzimidazolethiol"
    ],
    uses: [
      "Pharmaceutical Synthesis",
      "Fine Chemical Manufacturing",
      "Laboratory & Research"
    ],
    usedFor: [
      "Omeprazole",
      "Esomeprazole"
    ]
  },
  {
    slug: "2-mercapto-benzimidazole",
    name: "2-Mercapto Benzimidazole",
    abbreviation: "MBI",
    family: "intermediates",
    summary: "The parent benzimidazole thiol, used as a synthesis building block and as an industrial additive.",
    cas: "583-39-1",
    formula: "C7H6N2S",
    weight: "150.20 g/mol",
    grade: "98%+",
    form: "Solid",
    synonyms: [
      "2-Mercaptobenzimidazole",
      "1H-Benzimidazole-2-thiol",
      "2-MBI",
      "Antioxidant MB",
      "2-Benzimidazolethiol"
    ],
    uses: [
      "Pharmaceutical Synthesis",
      "Fine Chemical Manufacturing"
    ]
  },
  {
    slug: "diphenyl-acetonitrile",
    name: "Diphenyl Acetonitrile",
    family: "intermediates",
    summary: "A diphenyl nitrile whose acidic CH makes it a common starting point for further alkylation.",
    cas: "86-29-3",
    formula: "C14H11N",
    weight: "193.24 g/mol",
    grade: "98%+",
    form: "Solid",
    synonyms: [
      "2,2-Diphenylacetonitrile",
      "α-Phenylbenzeneacetonitrile",
      "Diphenylacetonitrile",
      "Benzhydryl cyanide",
      "Diphenylmethyl cyanide"
    ],
    uses: [
      "Pharmaceutical Synthesis",
      "Fine Chemical Manufacturing",
      "Laboratory & Research"
    ]
  },
  {
    slug: "diphenyl-acetic-acid",
    name: "Diphenyl Acetic Acid",
    family: "intermediates",
    summary: "The carboxylic acid of the diphenyl family, used as a building block for esters and amides.",
    cas: "117-34-0",
    formula: "C14H12O2",
    weight: "212.24 g/mol",
    grade: "98%+",
    form: "Solid",
    synonyms: [
      "2,2-Diphenylacetic acid",
      "α-Phenylphenylacetic acid",
      "Diphenylacetic acid",
      "Benzhydrylcarboxylic acid"
    ],
    uses: [
      "Pharmaceutical Synthesis",
      "Fine Chemical Manufacturing",
      "Laboratory & Research"
    ]
  },
  {
    slug: "benzhydryl-thioacetamide",
    name: "Benzhydryl Thioacetamide",
    family: "intermediates",
    summary: "A benzhydryl thioether amide, used mainly as an intermediate for modafinil.",
    cas: "68524-30-1",
    formula: "C15H15NOS",
    weight: "257.35 g/mol",
    grade: "98%+",
    form: "Solid",
    synonyms: [
      "2-(Benzhydrylthio)acetamide",
      "2-[(Diphenylmethyl)thio]acetamide",
      "Diphenylmethyl thioacetamide",
      "2-Benzhydrylsulfanylacetamide"
    ],
    uses: [
      "Pharmaceutical Synthesis",
      "Fine Chemical Manufacturing"
    ],
    usedFor: [
      "Modafinil"
    ],
    hazard: "Reported to ECHA as harmful if swallowed (H302) and very toxic to aquatic life with long-lasting effects (H410)"
  },
  {
    slug: "2-2-diphenyl-4-bromo-butyronitrile",
    name: "2,2-Diphenyl-4-Bromo Butyronitrile",
    family: "intermediates",
    summary: "A diphenyl nitrile carrying a bromoethyl arm, used to join the diphenyl group to an amine in multi-step synthesis.",
    cas: "39186-58-8",
    formula: "C16H14BrN",
    weight: "300.19 g/mol",
    grade: "98%+",
    form: "Solid",
    synonyms: [
      "4-Bromo-2,2-diphenylbutyronitrile",
      "4-Bromo-2,2-diphenylbutanenitrile"
    ],
    uses: [
      "Pharmaceutical Synthesis",
      "Fine Chemical Manufacturing",
      "Laboratory & Research"
    ]
  },
  {
    slug: "2-phenyl-butyric-acid",
    name: "2-Phenyl Butyric Acid",
    family: "intermediates",
    summary: "A phenyl-substituted C4 acid used as a pharmaceutical building block.",
    cas: "90-27-7",
    formula: "C10H12O2",
    weight: "164.20 g/mol",
    grade: "98%+",
    form: "Solid",
    synonyms: [
      "α-Ethylphenylacetic acid",
      "2-Phenylbutanoic acid",
      "2-Phenylbutyric acid",
      "alpha-Phenylbutyric acid"
    ],
    uses: [
      "Pharmaceutical Synthesis",
      "Fine Chemical Manufacturing"
    ]
  },
  {
    slug: "dimethyl-isopropyl-chloride-hydrochloride",
    name: "Dimethyl Isopropyl Chloride Hydrochloride",
    family: "intermediates",
    summary: "Supplied against the buyer's own specification. Send your structure or CAS number so we can confirm the exact compound.",
    grade: "98%+",
    form: "Solid",
    synonyms: [],
    uses: [
      "Pharmaceutical Synthesis",
      "Fine Chemical Manufacturing"
    ]
  },
  {
    slug: "benzyl-triethyl-ammonium-chloride",
    name: "Benzyl Triethyl Ammonium Chloride",
    abbreviation: "TEBAC",
    family: "catalysts",
    summary: "TEBAC. Carries anions from water into the organic phase for alkylation, substitution and condensation steps.",
    cas: "56-37-1",
    formula: "C13H22ClN",
    weight: "227.77 g/mol",
    form: "Crystalline powder",
    synonyms: [
      "TEBA",
      "BTEAC",
      "Benzyltriethylammonium chloride",
      "Triethylbenzylammonium chloride",
      "Benzyl triethylammonium chloride"
    ],
    uses: [
      "Phase Transfer Catalysis",
      "Pharmaceutical Synthesis",
      "Fine Chemical Manufacturing"
    ],
    storage: "Hygroscopic. Keep tightly closed, away from moisture."
  },
  {
    slug: "benzyl-tributyl-ammonium-chloride",
    name: "Benzyl Tributyl Ammonium Chloride",
    abbreviation: "BTBAC",
    family: "catalysts",
    summary: "BTBAC. Three butyl chains make it more soluble in organic solvents than TEBAC.",
    cas: "23616-79-7",
    formula: "C19H34ClN",
    weight: "311.94 g/mol",
    form: "Crystalline powder",
    synonyms: [
      "Benzyltributylammonium chloride",
      "Tributylbenzylammonium chloride"
    ],
    uses: [
      "Phase Transfer Catalysis",
      "Alkylation & Substitution Reactions",
      "Pharmaceutical Synthesis"
    ]
  },
  {
    slug: "phenyl-trimethyl-ammonium-chloride",
    name: "Phenyl Trimethyl Ammonium Chloride",
    abbreviation: "PTMAC",
    family: "catalysts",
    summary: "PTMAC. An aryl quaternary ammonium salt used as a phase transfer catalyst and as a reagent.",
    cas: "138-24-9",
    formula: "C9H14ClN",
    weight: "171.67 g/mol",
    form: "Crystalline powder",
    synonyms: [
      "N,N,N-Trimethylanilinium chloride",
      "Trimethylphenylammonium chloride"
    ],
    uses: [
      "Phase Transfer Catalysis",
      "Organic Synthesis",
      "Pharmaceutical Synthesis",
      "Laboratory & Research"
    ],
    storage: "Hygroscopic. Keep tightly closed, away from moisture."
  },
  {
    slug: "benzyl-triphenyl-phosphonium-chloride",
    name: "Benzyl Triphenyl Phosphonium Chloride",
    abbreviation: "BTPPC",
    family: "catalysts",
    summary: "BTPPC. Precursor to the benzylidene ylide for Wittig olefination, and a phase transfer catalyst.",
    cas: "1100-88-5",
    formula: "C25H22ClP",
    weight: "388.87 g/mol",
    form: "Crystalline powder",
    synonyms: [
      "Benzyltriphenylphosphonium chloride",
      "(Phenylmethyl)triphenylphosphonium chloride"
    ],
    uses: [
      "Wittig Reaction Reagent",
      "Phase Transfer Catalysis",
      "Pharmaceutical Synthesis",
      "Fine Chemical Manufacturing"
    ]
  },
  {
    slug: "butyl-triphenyl-phosphonium-chloride",
    name: "Butyl Triphenyl Phosphonium Chloride",
    family: "catalysts",
    summary: "Precursor to the butylidene ylide for Wittig olefination, and a phase transfer catalyst.",
    cas: "13371-17-0",
    formula: "C22H24ClP",
    weight: "354.86 g/mol",
    form: "Crystalline powder",
    synonyms: [
      "Butyltriphenylphosphonium chloride",
      "n-Butyltriphenylphosphonium chloride"
    ],
    uses: [
      "Wittig Reaction Reagent",
      "Phase Transfer Catalysis",
      "Fine Chemical Manufacturing"
    ]
  },
  {
    slug: "ethyl-triphenyl-phosphonium-bromide",
    name: "Ethyl Triphenyl Phosphonium Bromide",
    abbreviation: "ETPPB",
    family: "catalysts",
    summary: "ETPPB. Precursor to the ethylidene ylide, turning aldehydes and ketones into alkenes.",
    cas: "1530-32-1",
    formula: "C20H20BrP",
    weight: "371.25 g/mol",
    grade: "99%+",
    form: "Crystalline powder",
    appearance: "White to off-white crystalline powder",
    meltingPoint: "203–208 °C",
    synonyms: [
      "Ethyltriphenylphosphonium bromide",
      "(Ethyl)triphenylphosphonium bromide",
      "ETPB",
      "Ethyl triphenylphosphonium bromide"
    ],
    uses: [
      "Wittig Reaction Reagent",
      "Phase Transfer Catalysis",
      "Pharmaceutical Synthesis",
      "Fine Chemical Manufacturing"
    ],
    storage: "Hygroscopic. Store sealed in a cool, dry place."
  },
  {
    slug: "ethyl-triphenyl-phosphonium-iodide",
    name: "Ethyl Triphenyl Phosphonium Iodide",
    abbreviation: "ETPPI",
    family: "catalysts",
    summary: "ETPPI. The iodide salt, used in Wittig olefination and as a resin-curing catalyst.",
    cas: "4736-60-1",
    formula: "C20H20IP",
    weight: "418.25 g/mol",
    grade: "99%+",
    form: "Crystalline powder",
    appearance: "White to off-white crystalline powder",
    meltingPoint: "161–166 °C",
    synonyms: [
      "Ethyltriphenylphosphonium iodide",
      "(Ethyl)triphenylphosphonium iodide",
      "ETPI"
    ],
    uses: [
      "Wittig Reaction Reagent",
      "Phase Transfer Catalysis",
      "Organic Synthesis"
    ],
    storage: "Sensitive to light and moisture. Store sealed and dark."
  },
  {
    slug: "methyl-triphenyl-phosphonium-bromide",
    name: "Methyl Triphenyl Phosphonium Bromide",
    abbreviation: "MTPPB",
    family: "catalysts",
    summary: "MTPPB. The standard salt for Wittig methylenation, giving terminal alkenes.",
    cas: "1779-49-3",
    formula: "C19H18BrP",
    weight: "357.22 g/mol",
    grade: "99%+",
    form: "Crystalline powder",
    appearance: "White to off-white crystalline powder",
    meltingPoint: "230–235 °C",
    synonyms: [
      "Methyltriphenylphosphonium bromide",
      "(Methyl)triphenylphosphonium bromide",
      "Methyl triphenylphosphonium bromide"
    ],
    uses: [
      "Wittig Methylenation",
      "Phase Transfer Catalysis",
      "Pharmaceutical Synthesis",
      "Organic Synthesis"
    ],
    storage: "Sensitive to humidity. Keep tightly closed in a dry area."
  },
  {
    slug: "methoxymethyl-triphenyl-phosphonium-chloride",
    name: "Methoxymethyl Triphenyl Phosphonium Chloride",
    abbreviation: "MMPPC",
    family: "catalysts",
    summary: "Extends an aldehyde by one carbon through an enol ether, the Wittig homologation.",
    cas: "4009-98-7",
    formula: "C20H20ClOP",
    weight: "342.80 g/mol",
    grade: "98%+",
    form: "Crystalline powder",
    appearance: "White to pale yellow crystalline powder",
    meltingPoint: "185–195 °C (dec.)",
    synonyms: [
      "MTPC",
      "(Methoxymethyl)triphenylphosphonium chloride",
      "Triphenyl(methoxymethyl)phosphonium chloride"
    ],
    uses: [
      "Wittig Homologation",
      "Carbonyl Homologation to Aldehydes",
      "Pharmaceutical Synthesis",
      "Phase Transfer Catalysis"
    ],
    storage: "Hygroscopic. Can decompose with excess moisture or heat."
  },
  {
    slug: "tetrabutyl-ammonium-bromide",
    name: "Tetrabutyl Ammonium Bromide",
    abbreviation: "TBAB",
    family: "catalysts",
    summary: "TBAB. The most widely used phase transfer catalyst for two-phase reactions.",
    cas: "1643-19-2",
    formula: "C16H36BrN",
    weight: "322.37 g/mol",
    grade: "99%+",
    form: "Crystalline powder",
    appearance: "White crystalline powder",
    meltingPoint: "103–106 °C",
    synonyms: [
      "Tetrabutylammonium bromide",
      "Tetra-n-butylammonium bromide",
      "Tetrabutyl ammonium bromide"
    ],
    uses: [
      "Phase Transfer Catalysis",
      "Alkylation Reactions",
      "Pharmaceutical Synthesis",
      "Ionic Liquid Precursor"
    ],
    storage: "Hygroscopic. Store tightly closed in a cool, dry area."
  },
  {
    slug: "tetrabutyl-ammonium-fluoride",
    name: "Tetrabutyl Ammonium Fluoride",
    abbreviation: "TBAF",
    family: "catalysts",
    summary: "TBAF. The usual fluoride source for removing silyl protecting groups.",
    cas: "429-41-4",
    formula: "C16H36FN",
    weight: "261.46 g/mol",
    grade: "98%+",
    form: "Crystalline solid",
    appearance: "White to off-white crystalline solid",
    meltingPoint: "62–63 °C",
    synonyms: [
      "Tetrabutylammonium fluoride",
      "Tetra-n-butylammonium fluoride"
    ],
    uses: [
      "Silyl Ether Deprotection",
      "Fluorination Reagent",
      "Phase Transfer Catalysis",
      "Mild Base for Condensations"
    ],
    storage: "Very hygroscopic. State whether you need the trihydrate or a solution in THF."
  },
  {
    slug: "tetrabutyl-ammonium-hydrogen-sulphate",
    name: "Tetrabutyl Ammonium Hydrogen Sulphate",
    abbreviation: "TBAHS",
    family: "catalysts",
    summary: "TBAHS. A phase transfer catalyst that is also used as an ion-pair reagent in HPLC.",
    cas: "32503-27-8",
    formula: "C16H37NO4S",
    weight: "339.54 g/mol",
    grade: "99%+",
    form: "Crystalline powder",
    appearance: "White crystalline powder",
    meltingPoint: "169–173 °C",
    synonyms: [
      "Tetrabutylammonium hydrogen sulfate",
      "Tetrabutylammonium bisulfate",
      "TBAHSO4",
      "Tetrabutylammonium hydrogensulfate",
      "Tetra-n-butylammonium hydrogen sulfate",
      "Tetrabutyl ammonium hydrogen sulfate"
    ],
    uses: [
      "Phase Transfer Catalysis",
      "Ion-Pair Chromatography",
      "Alkylation & Acylation Reactions",
      "Pharmaceutical Synthesis"
    ],
    storage: "Hygroscopic. Aqueous solutions are acidic."
  },
  {
    slug: "tetrabutyl-ammonium-iodide",
    name: "Tetrabutyl Ammonium Iodide",
    abbreviation: "TBAI",
    family: "catalysts",
    summary: "TBAI. Speeds up substitution by forming the alkyl iodide in the reaction mixture.",
    cas: "311-28-4",
    formula: "C16H36IN",
    weight: "369.37 g/mol",
    grade: "99%+",
    form: "Crystalline powder",
    appearance: "White to light yellow crystalline powder",
    meltingPoint: "144–147 °C",
    synonyms: [
      "Tetrabutylammonium iodide",
      "Tetra-n-butylammonium iodide"
    ],
    uses: [
      "Phase Transfer Catalysis",
      "Nucleophilic Substitution",
      "Etherification & Esterification",
      "Electrolyte & Analytical Reagent"
    ],
    storage: "Sensitive to light and moisture. Store opaque and airtight."
  },
  {
    slug: "tetraethyl-ammonium-bromide",
    name: "Tetraethyl Ammonium Bromide",
    abbreviation: "TEAB",
    family: "catalysts",
    summary: "TEAB. A compact, water-soluble quaternary ammonium salt for synthesis and electrochemistry.",
    cas: "71-91-0",
    formula: "C8H20BrN",
    weight: "210.16 g/mol",
    grade: "99%+",
    form: "Crystalline powder",
    appearance: "White to off-white crystalline powder",
    meltingPoint: "284–286 °C (dec.)",
    synonyms: [
      "Tetraethylammonium bromide"
    ],
    uses: [
      "Phase Transfer Catalysis",
      "Organic Synthesis",
      "Electrolyte in Electrochemistry",
      "Pharmaceutical Intermediates"
    ],
    storage: "Hygroscopic. Store tightly closed in a dry area."
  },
  {
    slug: "sodium-benzoate",
    name: "Sodium Benzoate",
    family: "excipients",
    summary: "Preservative (E211) for acidic liquid formulations such as syrups.",
    cas: "532-32-1",
    formula: "C7H5NaO2",
    weight: "144.10 g/mol",
    form: "Powder / Granules",
    synonyms: [
      "E211",
      "Benzoic acid sodium salt",
      "Sodium benzenecarboxylate"
    ],
    uses: [
      "Pharmaceutical Formulation"
    ]
  },
  {
    slug: "sorbitol-70-solution",
    name: "Sorbitol 70% Solution",
    family: "excipients",
    summary: "Aqueous sorbitol used as an excipient, humectant and sweetener in liquid and oral-care products.",
    cas: "50-70-4",
    formula: "C6H14O6",
    weight: "182.17 g/mol",
    grade: "70% solution",
    form: "Liquid (aqueous solution)",
    synonyms: [
      "Sorbitol solution 70%",
      "D-Sorbitol",
      "D-Glucitol",
      "E420"
    ],
    uses: [
      "Pharmaceutical Excipient",
      "Oral Care & Toothpaste"
    ]
  },
  {
    slug: "benzyl-alcohol",
    name: "Benzyl Alcohol",
    family: "excipients",
    summary: "Aromatic alcohol used in pharmaceutical formulation as a preservative and solvent.",
    cas: "100-51-6",
    formula: "C7H8O",
    weight: "108.14 g/mol",
    grade: "99.5%+",
    form: "Liquid",
    appearance: "Clear colourless liquid",
    synonyms: [
      "Phenylmethanol",
      "Phenylcarbinol",
      "Benzenemethanol"
    ],
    uses: [
      "Solvent",
      "Preservative",
      "Pharmaceutical Formulation"
    ]
  }
]

export const productsIn = (family: FamilySlug) => products.filter((p) => p.family === family)
export const getProduct = (slug: string) => products.find((p) => p.slug === slug)
export const getFamily = (slug: FamilySlug) => families.find((f) => f.slug === slug)!

/** Matches name, abbreviation, synonym, formula, CAS (with or without dashes) or the API it is used for. */
export function searchProducts(query: string, list: Product[] = products): Product[] {
  const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9]/g, "")
  const words = query.trim().split(/\s+/).map(norm).filter(Boolean)
  if (!words.length) return list
  return list.filter((p) => {
    const text = [p.name, p.abbreviation, p.cas, p.formula, ...p.synonyms, ...(p.usedFor ?? [])].filter(Boolean).map((s) => norm(s!)).join("|")
    return words.every((w) => text.includes(w))
  })
}
