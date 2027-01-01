"use client"

import { Search } from "lucide-react"
import Link from "next/link"
import { useState } from "react"
import { searchProducts } from "@/lib/products"

/** Home page lookup. Works as a plain form without JavaScript; lists matches while typing with it. */
export function ProductSearch() {
  const [q, setQ] = useState("")
  const results = q.trim().length > 1 ? searchProducts(q) : []
  const active = q.trim().length > 1

  return (
    <div className="relative">
      <form action="/products" role="search" className="flex gap-2">
        <label htmlFor="home-search" className="sr-only">Search by product name or CAS number</label>
        <div className="relative flex-1">
          <Search aria-hidden className="pointer-events-none absolute left-4 top-1/2 hidden size-5 -translate-y-1/2 text-slate sm:block" />
          <input id="home-search" name="q" type="search" value={q} onChange={(e) => setQ(e.target.value)} autoComplete="off" placeholder="Name or CAS number" className="input !min-h-14 sm:!pl-12 sm:!text-lg" />
        </div>
        <button className="btn btn-primary !min-h-14">Search</button>
      </form>
      <p aria-live="polite" className="sr-only">{active ? `${results.length} ${results.length === 1 ? "match" : "matches"}` : ""}</p>
      {active && (
        <div className="absolute inset-x-0 top-full z-20 mt-2 overflow-hidden rounded-box border border-line bg-white shadow-[0_18px_40px_-18px_rgba(8,31,51,.45)]">
          {results.length ? (
            <ul className="max-h-80 overflow-y-auto">
              {results.slice(0, 6).map((p) => (
                <li key={p.slug} className="border-b border-line last:border-0">
                  <Link href={`/products/${p.slug}`} className="flex items-baseline justify-between gap-4 px-4 py-3 hover:bg-mist focus-visible:-outline-offset-2">
                    <span className="font-semibold text-navy">{p.name}</span>
                    <span className="num text-sm text-slate">{p.cas}</span>
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <p className="px-4 py-4">
              Not in our list yet. <Link className="link" href={`/request-a-quote?name=${encodeURIComponent(q)}`}>Ask us to source “{q}”</Link>
            </p>
          )}
        </div>
      )}
    </div>
  )
}
