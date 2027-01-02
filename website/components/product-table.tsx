import Link from "next/link"
import { Formula } from "@/components/formula"
import type { Product } from "@/lib/catalogue"
import { structureImg } from "@/lib/images"
import { productPath } from "@/lib/site"

/** Products with their identifying data. On small screens the extra columns fold into the name. */
export function ProductTable({ list, caption }: { list: Product[]; caption: string }) {
  return (
    <table className="ptable">
      <caption className="sr-only">{caption}</caption>
      <thead>
        <tr><th scope="col">Structure</th><th scope="col">Product</th><th scope="col">CAS number</th><th scope="col">Formula</th><th scope="col">Mol. weight</th><th scope="col">Typical assay</th><th scope="col">Used to make</th></tr>
      </thead>
      <tbody>
        {list.map((p) => (
          <tr key={p.slug}>
            <td className="w-28 lg:w-36">{p.molecule ? <img src={structureImg(p.slug, true)} alt={`Structure of ${p.name}`} width={128} height={96} loading="lazy" className="h-20 w-[6.5rem] object-contain lg:h-24 lg:w-32" /> : <span className="small block w-24 text-slate">Confirmed with you</span>}</td>
            <th scope="row" className="!whitespace-normal">
              <Link href={productPath(p.slug)} className="pname break-words">{p.name}</Link>
              <span className="small mt-0.5 block font-normal text-slate lg:hidden">{p.cas ? <span className="num">CAS {p.cas}</span> : "CAS number on request"}{p.usedFor && <span className="block">For {p.usedFor.join(" and ").toLowerCase()}</span>}</span>
            </th>
            <td className="num max-lg:hidden">{p.cas ?? "On request"}</td>
            <td className="whitespace-nowrap max-lg:hidden">{p.formula ? <Formula text={p.formula} /> : "On request"}</td>
            <td className="num max-lg:hidden">{p.weight ?? "On request"}</td>
            <td className="num max-lg:hidden">{p.grade ?? "To your limit"}</td>
            <td className="max-lg:hidden">{p.usedFor?.join(", ") ?? "Side chains"}</td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}
