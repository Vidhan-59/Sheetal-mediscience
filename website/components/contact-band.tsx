import Link from "next/link"
import { site, whatsappLink } from "@/lib/site"

export function ContactBand({ title = "Send us your requirement", text = "Give us the product, quantity, specification and destination. We reply with what we can supply, and a quotation." }: { title?: string; text?: string }) {
  return (
    <section className="on-dark bg-navy text-white">
      <div className="wrap flex flex-col gap-8 py-14 md:flex-row md:items-center md:justify-between md:py-16">
        <div>
          <h2 className="h2 !text-white">{title}</h2>
          <p className="mt-3 max-w-[56ch] text-[#d5e6ef]">{text}</p>
        </div>
        <div className="flex shrink-0 flex-wrap gap-3">
          <Link href="/request-a-quote" className="btn btn-mint">Request a quote</Link>
          <a href={whatsappLink(`Hello ${site.name}, I have an enquiry.`)} className="btn btn-ghost" target="_blank" rel="noopener">WhatsApp us</a>
        </div>
      </div>
    </section>
  )
}
