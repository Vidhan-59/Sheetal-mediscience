"use client"

import { Check, Copy } from "lucide-react"
import { useState } from "react"

/** Copies a number that buyers need in their own forms: CAS, GST or IEC. */
export function CopyButton({ value, label, className = "" }: { value: string; label: string; className?: string }) {
  const [done, setDone] = useState(false)
  return (
    <button
      type="button"
      className={`inline-grid size-9 shrink-0 place-items-center rounded-[3px] align-middle transition-colors hover:bg-current/10 ${className}`}
      onClick={() => navigator.clipboard?.writeText(value).then(() => { setDone(true); setTimeout(() => setDone(false), 1800) }, () => undefined)}
    >
      {done ? <Check aria-hidden className="size-4" /> : <Copy aria-hidden className="size-4" />}
      <span className="sr-only" aria-live="polite">{done ? `${label} copied` : `Copy ${label}`}</span>
    </button>
  )
}
