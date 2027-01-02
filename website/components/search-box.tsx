"use client"

import { ArrowRight, Search } from "lucide-react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { useRef, useState } from "react"
import type { Item } from "@/lib/catalogue"
import { structureImg } from "@/lib/images"
import { search } from "@/lib/search"
import { productPath } from "@/lib/site"

let index: Promise<Item[] | null> | undefined
/** Fetched once, on the first focus. If that fails, the form still opens the product list. */
const loadIndex = () =>
  (index ??= fetch("/search.json")
    .then((r) => (r.ok ? (r.json() as Promise<Item[]>) : null))
    .catch(() => null)
    .then((list) => { if (!list) index = undefined; return list }))

/** Looks products up while you type. Without JavaScript it is a plain form that opens the product list. */
export function SearchBox({ id, up = false }: { id: string; up?: boolean }) {
  const [q, setQ] = useState("")
  const [list, setList] = useState<Item[] | null>(null)
  const [open, setOpen] = useState(false)
  const box = useRef<HTMLDivElement>(null)
  const router = useRouter()
  const asked = q.trim().length > 1
  const found = asked && list ? search(q, list) : []
  const show = open && asked && list !== null

  const move = (step: number) => {
    const stops = [...box.current!.querySelectorAll<HTMLElement>("input, [data-stop]")]
    stops[(stops.indexOf(document.activeElement as HTMLElement) + step + stops.length) % stops.length]?.focus()
  }

  return (
    <div
      ref={box}
      className="relative"
      onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false) }}
      onKeyDown={(e) => {
        if (!show) return
        if (e.key === "ArrowDown" || e.key === "ArrowUp") { e.preventDefault(); move(e.key === "ArrowDown" ? 1 : -1) }
        if (e.key === "Escape") { e.preventDefault(); e.stopPropagation(); setOpen(false); box.current!.querySelector("input")!.focus() }
      }}
    >
      <form
        action="/pharma-intermediates" role="search" className="relative"
        onSubmit={(e) => {
          if (!asked || !list) return
          e.preventDefault()
          // One match opens that product. No match starts an enquiry with the name filled in.
          router.push(found.length === 1 ? productPath(found[0].slug) : found.length ? "/pharma-intermediates" : `/request-a-quote?name=${encodeURIComponent(q.trim())}`)
        }}
      >
        <label htmlFor={id} className="sr-only">Search by product name, CAS number or API</label>
        <Search aria-hidden className="pointer-events-none absolute left-4 top-1/2 size-[1.125rem] -translate-y-1/2 text-slate" />
        <input
          id={id} name="q" type="search" value={q} autoComplete="off" placeholder="Product, CAS or API"
          onFocus={() => { setOpen(true); loadIndex().then(setList) }}
          onChange={(e) => { setQ(e.target.value); setOpen(true) }}
          className="h-14 w-full rounded-[3px] border-0 bg-white pl-11 pr-28 text-[1.0625rem] text-navy outline-none placeholder:text-[#61727f] focus:shadow-[0_0_0_3px_rgb(120_178_222/.9)] [&::-webkit-search-cancel-button]:hidden"
        />
        <button className="btn btn-primary absolute right-1.5 top-1.5 !min-h-11 !px-5">Search</button>
      </form>
      <p aria-live="polite" className="sr-only">{show ? `${found.length} ${found.length === 1 ? "product" : "products"} found` : ""}</p>
      {show && (
        <div data-lenis-prevent className={`panel absolute inset-x-0 z-20 max-h-[min(24rem,46svh)] overflow-y-auto overscroll-contain rounded-[3px] bg-white text-navy shadow-[0_20px_44px_-16px_rgb(9_31_51/.6)] ${up ? "bottom-full mb-2 md:bottom-auto md:top-full md:mb-0 md:mt-2" : "top-full mt-2"}`}>
          {found.length ? (
            <ul className="divide-y divide-line">
              {found.map((p) => (
                <li key={p.slug}>
                  <Link data-stop href={productPath(p.slug)} className="group flex items-center gap-4 p-2.5 pr-4 hover:bg-mist focus-visible:bg-mist focus-visible:-outline-offset-2">
                    <span className="h-12 w-16 shrink-0">{p.molecule && <img src={structureImg(p.slug, true)} alt="" width={64} height={48} className="size-full object-contain" />}</span>
                    <span className="min-w-0 flex-1">
                      <span className="block font-semibold leading-snug">{p.name}</span>
                      <span className="block truncate small text-slate">{p.cas ? `CAS ${p.cas}` : p.line}</span>
                    </span>
                    <ArrowRight aria-hidden className="arrow size-4 shrink-0" />
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <p className="p-4">
              Not in our list. <Link data-stop className="link" href={`/request-a-quote?name=${encodeURIComponent(q)}`}>Ask us to source “{q}”</Link>
            </p>
          )}
        </div>
      )}
    </div>
  )
}
