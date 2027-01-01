"use client"

import { Menu, X } from "lucide-react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { useEffect, useRef, useState } from "react"
import { nav, site } from "@/lib/site"

export function Header() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)
  const toggle = useRef<HTMLButtonElement>(null)
  const isCurrent = (href: string) => pathname === href || pathname.startsWith(`${href}/`)

  useEffect(() => setOpen(false), [pathname])
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return
      setOpen(false)
      toggle.current?.focus()
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [open])

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-white">
      <div className="wrap flex h-[4.75rem] items-center justify-between gap-6">
        <Link href="/" className="shrink-0" aria-label={`${site.name} home`}>
          <img src="/brand/header.svg" alt="" width={216} height={57} className="h-auto w-[11.5rem] sm:w-[13.5rem]" />
        </Link>
        <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
          {nav.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              aria-current={isCurrent(n.href) ? "page" : undefined}
              className="rounded-md px-3.5 py-2.5 text-base font-semibold text-navy underline-offset-8 hover:bg-mist aria-[current=page]:underline aria-[current=page]:decoration-green aria-[current=page]:decoration-[3px]"
            >
              {n.label}
            </Link>
          ))}
          <Link href="/request-a-quote" className="btn btn-primary ml-3">
            Request a quote
          </Link>
        </nav>
        <button
          ref={toggle}
          type="button"
          className="-mr-2 grid size-12 place-items-center rounded-md text-navy hover:bg-mist lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen(!open)}
        >
          {open ? <X aria-hidden /> : <Menu aria-hidden />}
        </button>
      </div>
      <nav id="mobile-menu" aria-label="Mobile" hidden={!open} className="border-t border-line bg-white lg:hidden">
        <div className="wrap flex flex-col py-3">
          {nav.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              onClick={() => setOpen(false)}
              aria-current={isCurrent(n.href) ? "page" : undefined}
              className="border-b border-line py-3.5 text-lg font-semibold text-navy aria-[current=page]:text-green"
            >
              {n.label}
            </Link>
          ))}
          <Link href="/request-a-quote" onClick={() => setOpen(false)} className="btn btn-primary my-4">
            Request a quote
          </Link>
        </div>
      </nav>
    </header>
  )
}
