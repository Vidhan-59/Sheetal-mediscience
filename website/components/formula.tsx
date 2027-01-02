/** Molecular formula with real subscripts: C8H8N2OS. */
export function Formula({ text }: { text: string }) {
  return <>{text.split(/(\d+)/).map((part, i) => (/^\d+$/.test(part) ? <sub key={i} className="text-[.72em]">{part}</sub> : part))}</>
}
