import { Download } from "lucide-react"
import Link from "next/link"
import { cataloguePdf } from "@/lib/site"

/** The closing call on every page. */
export function Enquire({ title = "Request a quotation", text = "Send the product, quantity, grade and destination. We reply with what we can supply, and a price.", href = "/request-a-quote" }: { title?: string; text?: string; href?: string }) {
  return (
    <section className="on-dark bg-navy text-white">
      <div className="wrap flex flex-wrap items-center justify-between gap-x-12 gap-y-7 py-[clamp(2.75rem,4.5vw,4rem)]">
        <div className="max-w-[38rem]"><h2 className="h2 !text-white">{title}</h2><p className="mt-2 text-pale">{text}</p></div>
        <div className="flex flex-wrap gap-3">
          <Link href={href} className="btn btn-white">Request a quote</Link>
          <a href={cataloguePdf} className="btn btn-ghost" download><Download aria-hidden className="size-[1.125rem]" /> Product catalogue (PDF)</a>
        </div>
      </div>
    </section>
  )
}
