"use client"

import { Search } from "lucide-react"
import Link from "next/link"
import { useSearchParams } from "next/navigation"
import { useEffect, useState } from "react"
import { ProductList } from "@/components/product-list"
import { families, products, searchProducts } from "@/lib/products"

export function ProductBrowser() {
  const params = useSearchParams()
  const [q, setQ] = useState(params.get("q") ?? "")
  const [range, setRange] = useState(params.get("range") ?? "")

  // Follow menu and footer links that change the address while this page is open.
  useEffect(() => {
    setQ(params.get("q") ?? "")
    setRange(params.get("range") ?? "")
  }, [params])

  const update = (nextQ: string, nextRange: string) => {
    setQ(nextQ)
    setRange(nextRange)
    const sp = new URLSearchParams()
    if (nextQ) sp.set("q", nextQ)
    if (nextRange) sp.set("range", nextRange)
    window.history.replaceState(null, "", sp.size ? `/products?${sp}` : "/products")
  }

  const found = searchProducts(q).filter((p) => !range || p.family === range)
  const options = [{ slug: "", name: "All", count: products.length }, ...families.map((f) => ({ slug: f.slug as string, name: f.name, count: products.filter((p) => p.family === f.slug).length }))]

  return (
    <>
      <div className="mb-10 grid gap-5 lg:grid-cols-[22rem_1fr] lg:items-center">
        <div className="relative">
          <label htmlFor="product-search" className="sr-only">Search by name, synonym, CAS number or API</label>
          <Search aria-hidden className="pointer-events-none absolute left-3.5 top-1/2 size-5 -translate-y-1/2 text-slate" />
          <input id="product-search" type="search" className="input !pl-11" placeholder="Name, CAS number or API" value={q} onChange={(e) => update(e.target.value, range)} />
        </div>
        <div role="group" aria-label="Filter by range" className="flex flex-wrap gap-2 lg:justify-end">
          {options.map((o) => (
            <button key={o.slug} type="button" aria-pressed={range === o.slug} onClick={() => update(q, o.slug)} className="min-h-11 rounded-md border-[1.5px] border-line px-4 font-semibold text-navy hover:border-navy aria-pressed:border-navy aria-pressed:bg-navy aria-pressed:text-white">
              {o.name} <span className="num font-medium opacity-80">{o.count}</span>
            </button>
          ))}
        </div>
      </div>
      <p aria-live="polite" className="sr-only">{found.length} products shown</p>
      {found.length ? (
        <ProductList items={found} />
      ) : (
        <div className="rounded-box bg-mist p-8">
          <h2 className="h3">No match for “{q}”</h2>
          <p className="mt-2 max-w-[60ch]">Our list shows regular items only. Send us the name or CAS number and we will tell you whether we can source it.</p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Link href={`/request-a-quote?name=${encodeURIComponent(q)}`} className="btn btn-primary">Ask us to source it</Link>
            <button type="button" className="btn btn-line" onClick={() => update("", "")}>Show all products</button>
          </div>
        </div>
      )}
    </>
  )
}
