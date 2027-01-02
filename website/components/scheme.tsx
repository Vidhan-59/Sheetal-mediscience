import scheme from "@/lib/catalogue/scheme.json"

interface Drawing { box: number[]; lines: (string | number)[][]; letters: (string | number)[][] }
const ink = (own: string | number) => (own ? "var(--color-blue)" : "var(--color-navy)")
const at = (ms: number) => ({ "--d": Math.round(ms) }) as React.CSSProperties

function Part({ part, name, role, from, gap }: { part: Drawing; name: string; role: string; from: number; gap: number }) {
  return (
    <div className="w-full">
      <svg viewBox={part.box.join(" ")} className="part" style={{ width: `${Math.round(part.box[2] / 6.6)}%` }} role="img" aria-label={`Structure of ${name}`}>
        {part.lines.map(([d, own], i) => <path key={i} d={d as string} pathLength={1} fill="none" stroke={ink(own)} strokeWidth={2.4} className="bond" style={at(from + i * gap)} />)}
        {part.letters.map(([d, own], i) => <path key={i} d={d as string} fill={ink(own)} className="later" style={at(from + part.lines.length * gap)} />)}
      </svg>
      <p className="mt-4 font-semibold leading-snug text-navy">{name}</p>
      <p className="small text-slate">{role}</p>
    </div>
  )
}

/** Reaction outline for omeprazole. The intermediate we supply is blue, before and after. */
export function Scheme() {
  return (
    <div className="scheme" data-reveal="draw">
      <Part part={scheme.intermediate} name="2-Mercapto-5-methoxybenzimidazole" role="Our intermediate, CAS 37052-78-1" from={0} gap={28} />
      <span aria-hidden className="text-3xl font-light text-slate lg:justify-self-center">+</span>
      <Part part={scheme.partner} name="Chloromethylpyridine" role="Made or bought by the API maker" from={500} gap={28} />
      <div className="later flex w-full max-w-56 flex-col gap-1 text-center max-lg:text-left" style={at(1150)}>
        <span className="small text-slate">Coupling</span>
        <svg viewBox="0 0 160 12" className="w-full max-lg:hidden" aria-hidden><path d="M0 6h156m-7-5 7 5-7 5" fill="none" stroke="var(--color-navy)" strokeWidth={1.6} /></svg>
        <svg viewBox="0 0 12 48" className="w-3 lg:hidden" aria-hidden><path d="M6 0v46m-5-7 5 7 5-7" fill="none" stroke="var(--color-navy)" strokeWidth={1.6} /></svg>
        <span className="small text-slate">then oxidation</span>
      </div>
      <Part part={scheme.api} name="Omeprazole" role="The API. The blue half is still our intermediate." from={1400} gap={28} />
    </div>
  )
}
