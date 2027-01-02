import Link from "next/link"
import { Formula } from "@/components/formula"
import type { Product } from "@/lib/catalogue"
import { materialImg, structureImg } from "@/lib/images"
import { productPath } from "@/lib/site"

/** Structure drawing with the data a buyer checks first. */
export function ProductCard({ p }: { p: Product }) {
  return (
    <article className="group relative flex h-full flex-col border border-line bg-white transition-colors duration-200 hover:border-blue">
      <div className="relative aspect-[16/10] overflow-hidden border-b border-line">
        {p.molecule ? <img src={structureImg(p.slug)} alt={`Structure of ${p.name}`} width={480} height={360} loading="lazy" className="absolute inset-0 size-full object-contain p-5" /> : <img {...materialImg(p.slug)} sizes="(min-width: 1024px) 24rem, 90vw" alt={`Illustration: ${p.photoAlt}`} loading="lazy" className="zoom absolute inset-0 size-full object-cover" />}
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="h3"><Link href={productPath(p.slug)} className="pname break-words">{p.name}</Link></h3>
        <dl className="small mt-3 grid grid-cols-[auto_1fr] gap-x-4 gap-y-0.5">
          <dt className="text-slate">CAS</dt><dd className="num">{p.cas ?? "On request"}</dd>
          {p.formula && <><dt className="text-slate">Formula</dt><dd><Formula text={p.formula} /></dd></>}
          {p.usedFor && <><dt className="text-slate">Used for</dt><dd>{p.usedFor.join(", ")}</dd></>}
        </dl>
      </div>
    </article>
  )
}
