import type { Product } from "@/lib/products"

/** 2D structure drawn from the PubChem record. Products without a confirmed CAS number have none. */
export function Structure({ product, className = "" }: { product: Product; className?: string }) {
  if (!product.cas)
    return <div className={`grid place-items-center text-center text-sm text-slate ${className}`}>Structure confirmed on enquiry</div>
  return (
    <img src={`/structures/${product.slug}.svg`} alt={`Chemical structure of ${product.name}`} width={480} height={360} loading="lazy" className={`object-contain ${className}`} />
  )
}
