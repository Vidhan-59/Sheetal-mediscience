import type { Item } from "@/lib/catalogue"

const clean = (s: string) => s.toLowerCase().replace(/[^a-z0-9]/g, "")

/**
 * Every word must match the name, a synonym, the CAS number (dashes optional),
 * the formula or the API. The closest names come first.
 */
export function search(query: string, list: Item[]): Item[] {
  const words = query.split(/\s+/).map(clean).filter(Boolean)
  if (!words.length) return list
  const whole = clean(query)
  const rank = (p: Item) => {
    const parts = p.find.split("|")
    return parts.includes(whole) ? 0 : parts[0].startsWith(whole) ? 1 : parts.some((s) => s.startsWith(whole)) ? 2 : 3
  }
  return list.filter((p) => words.every((w) => p.find.includes(w))).map((p, i) => [rank(p), i, p] as const).sort((a, b) => a[0] - b[0] || a[1] - b[1]).map((x) => x[2])
}
