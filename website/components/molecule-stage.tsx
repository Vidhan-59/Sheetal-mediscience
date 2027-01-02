"use client"

import { RotateCcw, RotateCw } from "lucide-react"
import { useEffect, useRef, useState } from "react"
import type { Molecule, Viewer } from "@/lib/viewer"

const paper = "#dde5ec"

/** Live 3D model of a molecule. The code for it loads only when a visitor opens this view. */
export function MoleculeStage({ name, mol, keys }: { name: string; mol: Molecule; keys: { name: string; color: string }[] }) {
  const holder = useRef<HTMLDivElement>(null)
  const viewer = useRef<Viewer | null>(null)
  const [state, setState] = useState<"loading" | "live" | "none">("loading")

  useEffect(() => {
    const box = holder.current!
    let gone = false
    let canvas: HTMLCanvasElement | undefined
    import("@/lib/viewer").then(({ createViewer }) => {
      if (gone) return
      canvas = document.createElement("canvas")
      canvas.tabIndex = 0
      canvas.setAttribute("role", "img")
      canvas.setAttribute("aria-label", `3D model of ${name}. Drag it or use the arrow keys to turn it.`)
      canvas.addEventListener("keydown", (e) => {
        const step = { ArrowLeft: [-0.45, 0], ArrowRight: [0.45, 0], ArrowUp: [0, -0.45], ArrowDown: [0, 0.45] }[e.key]
        if (!step) return
        e.preventDefault()
        viewer.current?.nudge(step[0], step[1])
      })
      canvas.addEventListener("webglcontextlost", () => { if (!gone) setState("none") })
      box.append(canvas)
      viewer.current = createViewer(canvas, mol, paper, 1, () => undefined)
      if (!viewer.current) { canvas.remove(); return setState("none") }
      setState("live")
    }, () => setState("none"))
    return () => {
      gone = true
      viewer.current?.destroy()
      viewer.current = null
      canvas?.remove()
    }
  }, [mol, name])

  const button = "grid size-11 place-items-center rounded-[3px] border border-field bg-white/70 transition-colors hover:bg-white"
  return (
    <div className="stage absolute inset-0 text-navy" style={{ background: paper }}>
      <div ref={holder} className={`absolute inset-0 transition-opacity duration-500 ${state === "live" ? "" : "opacity-0"}`} />
      {state !== "live" && <p className="grid h-full place-items-center px-8 text-center">{state === "loading" ? "Loading the model…" : "This device cannot show the 3D model."}</p>}
      {state === "live" && (
        <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-4">
          <ul aria-label="Colour key" className="small flex flex-wrap gap-x-3.5 gap-y-0.5">{keys.map((k) => (<li key={k.name} className="flex items-center gap-1.5"><span aria-hidden className="size-2.5 rounded-full shadow-[0_0_0_1px_rgb(12_43_69/.35)]" style={{ background: k.color }} />{k.name}</li>))}</ul>
          <div className="pointer-events-auto flex shrink-0 gap-2">
            <button type="button" aria-label="Turn the model left" className={button} onClick={() => viewer.current?.nudge(-0.8, 0)}><RotateCcw aria-hidden className="size-[1.125rem]" /></button>
            <button type="button" aria-label="Turn the model right" className={button} onClick={() => viewer.current?.nudge(0.8, 0)}><RotateCw aria-hidden className="size-[1.125rem]" /></button>
          </div>
        </div>
      )}
    </div>
  )
}
