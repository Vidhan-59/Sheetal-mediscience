import Link from "next/link"
import { productPath } from "@/lib/site"

export interface Guide {
  slug: string
  /** Main heading. */
  title: string
  /** Search engine title, under 60 characters. */
  meta: string
  /** 140 to 155 characters. */
  description: string
  lead: string
  /** ISO date of the last check of the text. */
  date: string
  body: React.ReactNode
}

const Ext = ({ href, children }: { href: string; children: React.ReactNode }) => <a className="link" href={href} target="_blank" rel="noopener">{children}</a>
const P = ({ slug, children }: { slug: string; children: React.ReactNode }) => <Link className="link" href={productPath(slug)}>{children}</Link>

/** Articles on /guides. Add a new one at the top. */
export const guides: Guide[] = [
  {
    slug: "rfq-checklist",
    title: "What to put in an RFQ for an intermediate or API",
    meta: "RFQ Checklist for Pharma Intermediates and APIs",
    description: "An RFQ checklist for pharma intermediates and APIs: identity, grade, limits, quantity, documents and delivery. Use it, then send us your request.",
    lead: "A good RFQ gets you a price for the material you need, and not for the nearest thing available.",
    date: "2027-01-02",
    body: (
      <>
        <p>An RFQ for a pharma intermediate goes wrong in predictable ways. The name is ambiguous, the grade is missing, or the documents come up after the price is agreed. These six points prevent most of that.</p>
        <h2>Identify the compound</h2>
        <p>Give the CAS number together with the name you use. Trade names vary between countries, and a salt, a hydrate or a single isomer each has a CAS number of its own. If you have no number, send the structure.</p>
        <h2>State the grade you need</h2>
        <p>For an API, name the pharmacopoeia: IP, BP, USP or Ph. Eur. For an intermediate, attach your own specification. At the least, state the assay and how it is measured, because 98% by HPLC area and 98% by titration are different statements.</p>
        <h2>List the limits that matter to your process</h2>
        <ul>
          <li>Related substances: total, and any single impurity you control</li>
          <li>Moisture or loss on drying</li>
          <li>Residual solvents</li>
          <li>Particle size, if it affects how you charge or dissolve the material</li>
        </ul>
        <h2>Give two quantities</h2>
        <p>State what you need for the trial and what you expect to order regularly. Suppliers quote the two differently, and the second number tells them whether your project is worth planning for.</p>
        <h2>Ask for the documents now</h2>
        <p>Name every document that your quality team needs to approve a source: a COA for the batch, a safety data sheet, the method of analysis, and any statements. Some can only come from the manufacturer, so it takes time to find out.</p>
        <h2>Say where it is going</h2>
        <p>The destination decides the freight, the import papers and the transport rules. Include the country, the port or city, and the delivery term you prefer, such as FOB or CIF.</p>
        <p>Our <Link className="link" href="/request-a-quote">quote form</Link> follows the same order.</p>
      </>
    ),
  },
  {
    slug: "certificate-of-analysis",
    title: "How to read a certificate of analysis",
    meta: "How to Read a Certificate of Analysis (COA)",
    description: "How to read a certificate of analysis for an intermediate or API: batch, limits, assay basis and signature. Learn what to check before you accept it.",
    lead: "A COA tells you what was tested, in which batch, and against which limits. Here is what to look at first.",
    date: "2027-01-02",
    body: (
      <>
        <p>A certificate of analysis, or COA, reports test results for one batch of material. It is the first document your quality team asks for, and it is easy to skim. The points below are where problems usually show.</p>
        <h2>Does it belong to your batch?</h2>
        <p>Compare the product name, CAS number and batch number with the drum label. A COA marked “typical” or “specimen” describes the product in general. It says nothing about the material in front of you.</p>
        <h2>Are there limits beside the results?</h2>
        <p>Every test should show its acceptance limit and its result. Numbers are more useful than “complies”, because they show how close the batch is to the limit and let you follow the trend from batch to batch.</p>
        <h2>What does the assay figure mean?</h2>
        <ul>
          <li><strong>Method.</strong> An HPLC area percentage shows the share of the main peak. It does not count water, salts or anything else the detector cannot see.</li>
          <li><strong>Basis.</strong> “On the dried basis” or “on the anhydrous basis” means that the water has been calculated out. The material in the drum contains a little less.</li>
        </ul>
        <h2>Which tests are missing?</h2>
        <p>Put the COA beside your own specification. If you control residual solvents or a particular impurity and the COA does not list it, ask whether it was tested before you accept the batch.</p>
        <h2>Who made it, and who signed?</h2>
        <p>For APIs, section 11.4 of the <Ext href="https://www.ich.org/page/quality-guidelines">ICH Q7</Ext> guideline sets out what a COA should contain. That includes the batch number, the release date, each test with its limits and results, and a dated signature from the quality unit. If the material was repacked, the COA should still name the original manufacturer.</p>
        <p>More about the papers we can arrange is on our <Link className="link" href="/quality">quality and compliance</Link> page.</p>
      </>
    ),
  },
  {
    slug: "omeprazole-lansoprazole-intermediates",
    title: "Which benzimidazole goes into which prazole",
    meta: "Omeprazole and Lansoprazole Intermediates Compared",
    description: "Omeprazole and lansoprazole intermediates compared: which benzimidazole thiol each prazole API needs, with CAS numbers. Check yours before you order.",
    lead: "Omeprazole, lansoprazole and their relatives are built the same way, but they do not share the same intermediate.",
    date: "2027-01-02",
    body: (
      <>
        <p>Omeprazole and lansoprazole intermediates look alike on paper, and their trade names are close enough to mix up. The APIs themselves share one plan: a benzimidazole on one side, a pyridine on the other, and a sulphur atom between them.</p>
        <p>In the classic route, a benzimidazole with a sulphur atom reacts with a chloromethylpyridine. That gives a sulphide, which is oxidised once to the finished sulphoxide. The difference between the APIs lies in the small groups on each ring.</p>
        <h2>The benzimidazole for each API</h2>
        <div className="overflow-x-auto">
          <table>
            <thead><tr><th scope="col">API</th><th scope="col">Group on the benzimidazole</th><th scope="col">Intermediate</th></tr></thead>
            <tbody>
              <tr><td>Omeprazole, esomeprazole</td><td>Methoxy</td><td><P slug="2-mercapto-5-methoxybenzimidazole">2-Mercapto-5-methoxybenzimidazole</P>, CAS 37052-78-1</td></tr>
              <tr><td>Lansoprazole, rabeprazole</td><td>None</td><td><P slug="2-mercapto-benzimidazole">2-Mercaptobenzimidazole</P>, CAS 583-39-1</td></tr>
              <tr><td>Pantoprazole</td><td>Difluoromethoxy</td><td>5-Difluoromethoxy-2-mercaptobenzimidazole. Not on our regular list, so please ask</td></tr>
            </tbody>
          </table>
        </div>
        <h2>Two names for one compound</h2>
        <p>These intermediates can be drawn as a thiol, with hydrogen on the sulphur, or as a thione, with hydrogen on the nitrogen. The two forms change into each other, so both drawings describe one substance with one CAS number. The same movement of hydrogen is why you may see the methoxy group numbered 5 in one catalogue and 6 in another.</p>
        <h2>What to control</h2>
        <p>The sulphur atom takes part in the next step, so material that is already oxidised lowers the yield. Buyers usually ask for assay, moisture and related benzimidazoles. If you buy 2-mercaptobenzimidazole, state that it is for synthesis, because the same compound is also sold as a rubber antioxidant.</p>
      </>
    ),
  },
  {
    slug: "api-vs-intermediate",
    title: "API, intermediate or starting material?",
    meta: "API vs Intermediate vs Starting Material Explained",
    description: "API vs intermediate vs starting material: what each term means under ICH Q7 and Q11, and why it changes the documents you should ask a supplier for.",
    lead: "The three words describe where a material sits in the route, and that decides which rules and documents apply to it.",
    date: "2027-01-02",
    body: (
      <>
        <p>API, intermediate and starting material are used loosely in trade. In a regulatory file they have set meanings, and the difference affects what you can ask a supplier to provide.</p>
        <h2>Active pharmaceutical ingredient</h2>
        <p>The API is the substance that gives a medicine its effect. It goes into the tablet, capsule or injection. Pharmacopoeias publish monographs for many APIs, so you can buy them against IP, BP, USP or Ph. Eur. limits.</p>
        <h2>Intermediate</h2>
        <p>An intermediate is made on the way to the API and still has to go through at least one more chemical change or purification. There is usually no pharmacopoeia grade for it. Buyer and supplier agree a specification instead.</p>
        <h2>API starting material</h2>
        <p>This is the point in the route from which the API maker applies GMP. According to <Ext href="https://www.ich.org/page/quality-guidelines">ICH Q7</Ext>, it is a material that ends up as a significant part of the API’s structure. ICH Q11 explains how to choose and justify it. The same compound can be a starting material in one company’s filing and an intermediate in another’s.</p>
        <h2>What that means when you buy</h2>
        <div className="overflow-x-auto">
          <table>
            <thead><tr><th scope="col">Material</th><th scope="col">Bought against</th><th scope="col">Typical papers</th></tr></thead>
            <tbody>
              <tr><td>API</td><td>Pharmacopoeia or registered specification</td><td>COA, GMP certificate of the site, DMF or CEP reference</td></tr>
              <tr><td>Intermediate</td><td>Agreed specification</td><td>COA, safety data sheet, method of analysis</td></tr>
              <tr><td>Starting material</td><td>Specification in the API maker’s file</td><td>COA, safety data sheet, notice of process changes</td></tr>
            </tbody>
          </table>
        </div>
        <p>If you are not sure how your regulator classes a material, ask your regulatory team before you choose a supplier. See our <Link className="link" href="/pharma-intermediates">pharma intermediates</Link>, or send an enquiry for an <Link className="link" href="/apis">API</Link>.</p>
      </>
    ),
  },
]

export const getGuide = (slug: string) => guides.find((g) => g.slug === slug)
