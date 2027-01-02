"use client"

import { useState } from "react"
import { MoleculeStage } from "@/components/molecule-stage"
import { materialImg, structureImg } from "@/lib/images"
import type { Molecule } from "@/lib/viewer"

type View = "structure" | "material" | "model"

/** Structure drawing first. The material illustration and the 3D model are one click away. */
export function Gallery({ slug, name, photoAlt, mol, keys }: { slug: string; name: string; photoAlt: string; mol?: Molecule; keys: { name: string; color: string }[] }) {
  const [view, setView] = useState<View>(mol ? "structure" : "material")
  const views: [View, string][] = [["structure", "Structure"], ["material", "Appearance"], ["model", "3D model"]]
  return (
    <div className="border border-line">
      <div className="relative aspect-[4/3] overflow-hidden bg-white">
        {mol && <img src={structureImg(slug)} alt={`Chemical structure of ${name}`} width={480} height={360} fetchPriority="high" hidden={view !== "structure"} className="size-full object-contain p-[9%]" />}
        <div hidden={view !== "material"} className="absolute inset-0">
          <img {...materialImg(slug)} sizes="(min-width: 1024px) 38rem, 94vw" alt={photoAlt} loading={mol ? "lazy" : "eager"} className="size-full object-cover" />
          <p className="small absolute inset-x-0 bottom-0 bg-navy/80 px-4 py-2 text-white">Illustration made by software. The supplied material may look different.</p>
        </div>
        {mol && view === "model" && <MoleculeStage name={name} mol={mol} keys={keys} />}
      </div>
      {mol && (
        <div role="group" aria-label="Choose a view" className="grid grid-cols-3 divide-x divide-line border-t border-line">
          {views.map(([key, label]) => (
            <button key={key} type="button" aria-pressed={view === key} onClick={() => setView(key)} className="relative min-h-12 px-2 font-medium text-slate transition-colors hover:text-navy focus-visible:z-10 aria-pressed:bg-mist aria-pressed:font-semibold aria-pressed:text-navy aria-pressed:shadow-[inset_0_2px_0_var(--color-blue)]">{label}</button>
          ))}
        </div>
      )}
    </div>
  )
}
