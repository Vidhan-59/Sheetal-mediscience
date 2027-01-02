"use client"

import type Lenis from "lenis"
import { usePathname } from "next/navigation"
import { useEffect, useRef } from "react"

/**
 * Smooth wheel scrolling and the reveal-on-scroll effect for the whole site.
 * Both stay off when the visitor's device asks for less motion.
 */
export function Motion() {
  const path = usePathname()
  const lenis = useRef<Lenis | null>(null)

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return
    let gone = false
    import("lenis").then(({ default: Lenis }) => {
      if (!gone) lenis.current = new Lenis({ autoRaf: true, anchors: { offset: -96 }, lerp: 0.115 })
    })
    return () => {
      gone = true
      lenis.current?.destroy()
      lenis.current = null
    }
  }, [])

  useEffect(() => {
    // Drop any leftover glide from the last page, and keep the position the browser chose.
    lenis.current?.stop()
    lenis.current?.start()
    const seen = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue
          e.target.classList.add("in")
          seen.unobserve(e.target)
        }
      },
      { rootMargin: "0px 0px -12% 0px", threshold: 0.05 },
    )
    document.querySelectorAll("[data-reveal]:not(.in)").forEach((el) => seen.observe(el))
    return () => seen.disconnect()
  }, [path])

  return null
}
