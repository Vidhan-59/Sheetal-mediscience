import { Plus } from "lucide-react"
import { JsonLd } from "@/components/json-ld"

/** Questions that open on click. The answers are in the page from the start, also for search engines. */
export function Faq({ list }: { list: [question: string, answer: string][] }) {
  return (
    <div className="faq border-b border-line">
      {list.map(([q, a]) => (
        <details key={q} className="border-t border-line">
          <summary>{q}<Plus aria-hidden className="size-5 text-blue" /></summary>
          <p className="max-w-[68ch] pb-5">{a}</p>
        </details>
      ))}
      <JsonLd data={{ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: list.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) }} />
    </div>
  )
}
