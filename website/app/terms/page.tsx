import Link from "next/link"
import { PageHead } from "@/components/page-head"
import { pageMeta } from "@/lib/seo"
import { site } from "@/lib/site"

export const metadata = pageMeta("/terms", "Terms of Use and Product Disclaimer", "Terms of use and product disclaimer for the Sheetal Mediscience website: product data, intended use, quotes and orders. Read before you ask for a quote.")

const parts: [string, React.ReactNode][] = [
  ["About these terms", <>They apply to your use of this website. An order is governed by the quotation and the documents agreed for that order, not by this page.</>],
  ["For business buyers", "This website is for companies and laboratories that are allowed to buy and handle chemicals and pharmaceutical raw materials. We do not sell to the public."],
  ["Product information", "Data on the product pages is general reference data. Grades are typical. The specification for your order is the one in your quotation, and the results for your batch are in its certificate of analysis. Please test the material for your own use before you process it."],
  ["Not medical advice", "We sell raw materials, not medicines. Where a page names an API, it describes published chemistry. It makes no claim about safety, effect or treatment. Intermediates are for further manufacture only and not for human or animal use."],
  ["Laws and patents", "You are responsible for the licences, permits and import rules that apply to you, including rules on controlled substances and precursors. Naming an API does not mean that its manufacture or sale is free of patents in your country."],
  ["Prices and availability", "Nothing on this website is an offer. Prices, quantities and delivery dates are valid only when we confirm them in writing."],
  ["Pictures", "Structure drawings and 3D models are made from published chemical structures. Pictures of powders, the laboratory and the warehouse are illustrations made by software. They do not show our stock, staff or premises."],
  ["Content and links", "The text, drawings and pictures belong to us or are used with permission. Product names and trade marks belong to their owners. We are not responsible for the content of other websites that we link to."],
  ["Law", "Indian law applies to these terms."],
  ["Questions", <>Write to <a key="m" className="link" href={`mailto:${site.email}`}>{site.email}</a>, or see <Link key="c" className="link" href="/about#company">company details</Link>.</>],
]

export default function TermsPage() {
  return (
    <>
      <PageHead title="Terms and disclaimer" path={[["Terms and disclaimer", "/terms"]]}>How to use the information on this website.</PageHead>
      <div className="wrap section space-y-8">{parts.map(([t, d]) => (<section key={t}><h2 className="h3">{t}</h2><p className="mt-2 max-w-[68ch]">{d}</p></section>))}</div>
    </>
  )
}
