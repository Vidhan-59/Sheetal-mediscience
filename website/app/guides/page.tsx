import { ArrowRight } from "lucide-react"
import Link from "next/link"
import { Enquire } from "@/components/enquire"
import { PageHead } from "@/components/page-head"
import { guides } from "@/lib/guides"
import { pageMeta } from "@/lib/seo"

export const metadata = pageMeta("/guides", "Buyer Guides for Pharma Intermediates and APIs", "Buyer guides for pharma intermediates and APIs: writing an RFQ, reading a COA, and choosing the right intermediate. Read them, then request a quote.")

export default function GuidesPage() {
  return (
    <>
      <PageHead title="Guides for buyers" path={[["Guides", "/guides"]]}>Short answers to the questions that come up when you buy pharma intermediates and APIs.</PageHead>
      <ul className="wrap section">
        {guides.map((g) => (
          <li key={g.slug} className="border-t border-line last:border-b">
            <Link href={`/guides/${g.slug}`} className="group grid items-center gap-x-16 gap-y-1.5 py-6 lg:grid-cols-[1fr_1.2fr_1.5rem]">
              <h2 className="!text-xl transition-colors group-hover:text-blue">{g.title}</h2><p className="text-slate">{g.lead}</p><ArrowRight aria-hidden className="arrow size-[1.125rem] text-blue max-lg:hidden" />
            </Link>
          </li>
        ))}
      </ul>
      <Enquire />
    </>
  )
}
