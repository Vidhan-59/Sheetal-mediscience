import Link from "next/link"
import { Enquire } from "@/components/enquire"
import { Faq } from "@/components/faq"
import { PageHead } from "@/components/page-head"
import { Rows } from "@/components/rows"
import { scenes } from "@/lib/images"
import { pageMeta } from "@/lib/seo"

export const metadata = pageMeta("/quality", "Quality and Compliance: COA, SDS, DMF and GMP Papers", "Quality documents for pharma intermediates and APIs: COA, SDS, method of analysis, and how GMP and DMF papers are confirmed. Ask for yours with a quote.", "quality")

export default function QualityPage() {
  return (
    <>
      <PageHead title="Quality and compliance" path={[["Quality and compliance", "/quality"]]} picture={scenes.laboratory} focus="75% 60%">
        Tell us which quality documents you need when you enquire. We confirm them before you place the order, not after.
      </PageHead>
      <section className="wrap section grid gap-x-16 gap-y-6 lg:grid-cols-[1fr_2fr]">
        <h2 className="h2" data-reveal>Documents on request</h2>
        <div data-reveal><Rows rows={[
          ["Certificate of analysis", <>Test results for the batch, set against the agreed specification. <Link key="l" className="link" href="/guides/certificate-of-analysis">How to read a COA</Link></>],
          ["Safety data sheet", "Hazards, handling, storage and transport in the GHS 16-section format. Also called SDS or MSDS."],
          ["Method of analysis", "How each test is carried out, so your laboratory can repeat it."],
          ["Statements", "TSE/BSE, residual solvents, elemental impurities or nitrosamine risk. Ask for the ones you need, and we tell you whether the source can provide them."],
        ]} /></div>
      </section>
      <section className="border-y border-line bg-mist">
        <div className="wrap section grid gap-x-16 gap-y-6 lg:grid-cols-[1fr_2fr]">
          <div data-reveal><h2 className="h2">GMP, DMF and other filings</h2><p className="mt-3 max-w-[40ch] text-slate">A certificate belongs to one site or one product. We do not put general claims on this website.</p></div>
          <div data-reveal><Rows rows={[
            ["GMP certificate", "Issued to a manufacturing site. If your order needs one, we ask the manufacturer of that material and show you the certificate before you order."],
            ["DMF or CEP", "Held by the maker of an API. Intermediates are normally described inside the API maker’s own filing."],
            ["Pharmacopoeia grade", "Applies to APIs with a monograph in IP, BP, USP or Ph. Eur. Intermediates are supplied to an agreed specification."],
          ]} /></div>
        </div>
      </section>
      <section className="wrap section grid gap-x-16 gap-y-6 lg:grid-cols-[1fr_2fr]">
        <h2 className="h2" data-reveal>Test it before you commit</h2>
        <div className="max-w-[68ch] space-y-4" data-reveal>
          <p>New buyers usually move from a sample to a trial lot, then to regular orders. Sample terms are agreed for each enquiry, so include the specification you test against and your delivery address.</p>
          <p>When a batch arrives, compare the batch number on the drum with the certificate, and test it against your own limits before use.</p>
        </div>
      </section>
      <section className="wrap grid gap-x-16 gap-y-6 pb-[clamp(3.5rem,6.4vw,6rem)] lg:grid-cols-[1fr_2fr]">
        <h2 className="h2" data-reveal>Common questions</h2>
        <Faq list={[
          ["Is Sheetal Mediscience GMP certified?", "We do not claim a GMP certificate on this website. If your order needs GMP material, say so in the enquiry and we will confirm the manufacturing site and its certificate first."],
          ["Can you work to our specification?", "Yes, that is how we quote. Send your limits and test methods, and we tell you which of them can be met."],
          ["Who do I tell about a quality problem?", "Reply to your order email or call us, with the batch number and your test result. Keep a sealed sample from the batch."],
        ]} />
      </section>
      <Enquire />
    </>
  )
}
