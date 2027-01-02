import { ChevronRight } from "lucide-react"
import Link from "next/link"
import { JsonLd } from "@/components/json-ld"
import { crumbs } from "@/lib/seo"

/** Path to this page, for people and for search engines. The last entry is the page itself. */
export function Breadcrumb({ list, className = "" }: { list: [name: string, path: string][]; className?: string }) {
  return (
    <nav aria-label="Breadcrumb" className={className}>
      <ol className="flex flex-wrap items-center small gap-1.5">
        {([["Home", "/"], ...list.slice(0, -1)] as [string, string][]).map(([name, path], i) => (
          <li key={path} className="flex items-center gap-1.5">{i > 0 && <ChevronRight aria-hidden className="size-4" />}<Link className="inline-block py-1.5 underline-offset-4 hover:underline" href={path}>{name}</Link></li>
        ))}
      </ol>
      <JsonLd data={crumbs(list)} />
    </nav>
  )
}
