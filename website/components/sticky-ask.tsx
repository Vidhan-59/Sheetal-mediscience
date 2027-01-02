"use client"

import Link from "next/link"
import { useEffect, useState } from "react"

/** On phones, keeps the quote button at hand once the main one has scrolled away. */
export function StickyAsk({ href, whatsapp }: { href: string; whatsapp: string }) {
  const [on, setOn] = useState(false)
  useEffect(() => {
    const out = new Set<Element>()
    const seen = new IntersectionObserver((entries) => {
      for (const e of entries) if (e.isIntersecting) out.add(e.target); else out.delete(e.target)
      setOn(!out.size && window.scrollY > 200)
    })
    document.querySelectorAll("[data-ask], footer").forEach((el) => seen.observe(el))
    return () => seen.disconnect()
  }, [])
  return (
    <div inert={!on} className={`no-print fixed inset-x-0 bottom-0 z-40 flex gap-2.5 border-t border-line bg-white px-4 pb-[calc(.75rem+env(safe-area-inset-bottom))] pt-3 shadow-[0_-8px_20px_-16px_rgb(9_31_51/.5)] transition-transform duration-500 ease-soft md:hidden ${on ? "" : "translate-y-full"}`}>
      <Link href={href} className="btn btn-primary flex-1 !px-4">Request a quote</Link>
      <a href={whatsapp} target="_blank" rel="noopener" className="btn btn-line !px-5">WhatsApp</a>
    </div>
  )
}
