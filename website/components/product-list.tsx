import Link from "next/link"
import { Structure } from "@/components/structure"
import type { Product } from "@/lib/products"

/** Specification-sheet rows: structure, name, identifiers, quote link. Stacks on phones. */
export function ProductList({ items }: { items: Product[] }) {
  const cols = "md:grid-cols-[8.5rem_minmax(0,1fr)_7.5rem_9rem_5.5rem_7.5rem]"
  return (
    <div>
      <div aria-hidden className={`hidden gap-6 border-b-2 border-navy pb-3 text-sm font-bold text-navy md:grid ${cols}`}>
        <span>Structure</span><span>Product</span><span>CAS No.</span><span>Formula</span><span>Grade</span><span />
      </div>
      <ul>
        {items.map((p) => (
          <li key={p.slug} className={`relative grid grid-cols-[6.5rem_minmax(0,1fr)] items-center gap-x-5 gap-y-2 border-b border-line py-5 hover:bg-mist md:gap-6 md:py-3 ${cols}`}>
            <Structure product={p} className="row-span-4 h-20 w-full self-start md:row-span-1 md:h-[5.5rem] md:self-center" />
            <div>
              <h3 className="h3 !text-[1.0625rem]">
                <Link href={`/products/${p.slug}`} className="after:absolute after:inset-0 hover:text-blue">{p.name}</Link>
              </h3>
              <p className="text-[.9375rem] text-slate">
                {p.usedFor ? `Intermediate for ${p.usedFor.join(" and ").toLowerCase()}` : (p.abbreviation ?? p.synonyms[0] ?? "Made to buyer specification")}
              </p>
            </div>
            <p className="num"><span className="text-slate md:sr-only">CAS </span>{p.cas ?? "On enquiry"}</p>
            <p className={`num text-slate ${p.formula ? "" : "hidden md:block"}`}><span className="sr-only">Formula </span>{p.formula ? <Formula text={p.formula} /> : "On enquiry"}</p>
            <p className="num hidden text-slate md:block"><span className="sr-only">Typical grade </span>{p.grade === "70% solution" ? "70%" : (p.grade ?? "To spec")}</p>
            <Link href={`/request-a-quote?product=${p.slug}`} className="link relative z-10 col-start-2 justify-self-start py-2 md:col-start-auto md:justify-self-end">
              Get quote<span className="sr-only"> for {p.name}</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}

/** Molecular formula with real subscripts: C8H8N2OS. */
export function Formula({ text }: { text: string }) {
  return <>{text.split(/(\d+)/).map((part, i) => (/^\d+$/.test(part) ? <sub key={i} className="text-[.72em]">{part}</sub> : part))}</>
}
