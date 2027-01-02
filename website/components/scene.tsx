/** A picture that fills its box. The label says it is not a photo of our own site. */
export function Scene({ pic, sizes, first = false, className = "", focus = "50% 50%" }: { pic: { src: string; srcSet: string; width: number; height: number; alt: string }; sizes: string; first?: boolean; className?: string; focus?: string }) {
  return (
    <div className={`relative overflow-hidden bg-tint ${className}`}>
      <img {...pic} alt={pic.alt} sizes={sizes} {...(first ? { fetchPriority: "high" as const } : { loading: "lazy" as const })} className={`absolute inset-0 size-full object-cover ${first ? "settle" : "drift"}`} style={{ objectPosition: focus }} />
      <span className="absolute bottom-0 left-0 bg-navy/80 px-2.5 py-1 text-[.8125rem] text-white">Illustrative image</span>
    </div>
  )
}
