"use client"

import { ArrowRight, ChevronDown, Menu, X } from "lucide-react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { useEffect, useRef, useState } from "react"
import { cataloguePdf, nav, productPath, site, whatsappLink } from "@/lib/site"

export interface MenuGroup { name: string; products: { slug: string; name: string; cas?: string }[] }

const hub = "/pharma-intermediates"

export function Header({ groups }: { groups: MenuGroup[] }) {
  const path = usePathname()
  const [away, setAway] = useState(false)
  const [panel, setPanel] = useState(false)
  const menu = useRef<HTMLDialogElement>(null)
  const isCurrent = (href: string) => path === href || path.startsWith(`${href}/`)

  // Steps aside while the visitor reads down the page, and returns as soon as they scroll up.
  useEffect(() => {
    let last = window.scrollY
    const onScroll = () => {
      const y = Math.max(0, window.scrollY)
      if (y < 160) setAway(false)
      else if (Math.abs(y - last) > 6) {
        setAway(y > last)
        if (y > last) setPanel(false)
      }
      if (Math.abs(y - last) > 6) last = y
    }
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  useEffect(() => {
    setPanel(false)
    menu.current?.close()
  }, [path])

  const top = "underline-offset-4 hover:text-white hover:underline"
  return (
    <>
      <div className="no-print on-dark bg-navy text-[.9375rem] text-pale max-xl:hidden">
        <div className="wrap flex h-10 items-center justify-between gap-8">
          <p>Pharma intermediates and APIs from Ahmedabad, India</p>
          <p className="flex gap-7">
            <a className={`num ${top}`} href={`tel:+${site.people[0].digits}`}>{site.people[0].phone}</a>
            <a className={top} href={`mailto:${site.email}`}>{site.email}</a>
            <a className={top} href={cataloguePdf} download>Product catalogue (PDF)</a>
          </p>
        </div>
      </div>
      <header
        className="site-header no-print" data-away={away}
        onPointerLeave={() => setPanel(false)}
        onKeyDown={(e) => { if (e.key === "Escape") setPanel(false) }}
        onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setPanel(false) }}
      >
        <div className="wrap flex h-20 items-center justify-between gap-6">
          <Link href="/" className="block w-[11.75rem] shrink-0 sm:w-[13rem]" aria-label={`${site.name} home`}>
            <img src="/brand/header.svg" alt="" width={216} height={57} className="h-auto w-full" />
          </Link>
          <div className="flex items-center gap-1">
            <nav aria-label="Main" className="hidden items-center xl:flex">
              {nav.map((n) =>
                n.href === hub ? (
                  <div key={n.href} className="flex items-center" onPointerEnter={(e) => { if (e.pointerType === "mouse") setPanel(true) }}>
                    <Link href={n.href} aria-current={isCurrent(n.href) ? "page" : undefined} className="nav-link !pr-0.5 after:!right-0.5">{n.label}</Link>
                    <button type="button" aria-expanded={panel} aria-controls="product-panel" aria-label="Show the products" onClick={() => setPanel(!panel)} className="grid size-9 place-items-center">
                      <ChevronDown aria-hidden className={`size-4 transition-transform duration-200 ${panel ? "rotate-180" : ""}`} />
                    </button>
                  </div>
                ) : (
                  <Link key={n.href} href={n.href} aria-current={isCurrent(n.href) ? "page" : undefined} className="nav-link" onPointerEnter={() => setPanel(false)}>{n.label}</Link>
                ),
              )}
            </nav>
            <Link href="/request-a-quote" className="btn btn-primary ml-3 hidden sm:inline-flex">Request a quote</Link>
            <button type="button" aria-label="Open menu" className="-mr-2.5 grid size-12 place-items-center xl:hidden" onClick={() => menu.current?.showModal()}><Menu aria-hidden /></button>
          </div>
        </div>

        <div id="product-panel" hidden={!panel} className="panel absolute inset-x-0 top-full border-y border-line bg-white shadow-[0_24px_32px_-24px_rgb(9_31_51/.35)] max-xl:hidden">
          <div className="wrap grid grid-cols-3 gap-x-12 py-8">
            {groups.map((g) => (
              <div key={g.name}>
                <p className="border-b border-line pb-2.5 font-semibold text-navy">{g.name}</p>
                <ul className="pt-2">
                  {g.products.map((p) => (
                    <li key={p.slug}><Link href={productPath(p.slug)} className="-mx-2.5 flex items-baseline justify-between gap-5 px-2.5 py-2 leading-snug hover:bg-mist hover:text-blue"><span className="min-w-0 break-words">{p.name}</span><span className="num small text-slate">{p.cas}</span></Link></li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="border-t border-line bg-mist"><div className="wrap flex gap-10 py-3.5"><Link href={hub} className="group flex items-center gap-2 font-semibold text-blue">All pharma intermediates <ArrowRight aria-hidden className="arrow size-4" /></Link><Link href="/apis" className="group flex items-center gap-2 font-semibold text-blue">APIs on enquiry <ArrowRight aria-hidden className="arrow size-4" /></Link></div></div>
        </div>

        <dialog ref={menu} data-lenis-prevent aria-label="Menu" className="sheet overflow-y-auto overscroll-contain text-navy">
          <div className="wrap flex h-20 items-center justify-between border-b border-line">
            <img src="/brand/header.svg" alt="" width={216} height={57} loading="lazy" className="h-auto w-[11.75rem]" />
            <button type="button" aria-label="Close menu" className="-mr-2.5 grid size-12 place-items-center" onClick={() => menu.current?.close()}><X aria-hidden /></button>
          </div>
          <nav aria-label="Menu" className="wrap pb-12">
            <ul>
              {nav.map((n) => (<li key={n.href} className="border-b border-line"><Link href={n.href} aria-current={isCurrent(n.href) ? "page" : undefined} onClick={() => menu.current?.close()} className="flex items-center justify-between py-3.5 text-lg font-medium aria-[current=page]:text-blue">{n.label}<ArrowRight aria-hidden className="size-[1.125rem] text-slate" /></Link></li>))}
            </ul>
            <div className="mt-7 grid gap-3 sm:flex">
              <Link href="/request-a-quote" onClick={() => menu.current?.close()} className="btn btn-primary">Request a quote</Link>
              <a href={whatsappLink(`Hello ${site.name}, I have an enquiry.`)} target="_blank" rel="noopener" className="btn btn-line">WhatsApp</a>
            </div>
            <p className="mt-6 text-slate">{site.people.map((p) => <a key={p.digits} href={`tel:+${p.digits}`} className="num mr-6 inline-block py-1.5">{p.phone}</a>)}<a href={`mailto:${site.email}`} className="inline-block py-1.5">{site.email}</a></p>
          </nav>
        </dialog>
      </header>
    </>
  )
}
