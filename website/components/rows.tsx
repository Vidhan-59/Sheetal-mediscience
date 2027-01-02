/** Two-column list with thin rules: a name and what it means. */
export function Rows({ rows }: { rows: [string, React.ReactNode][] }) {
  return (
    <dl className="border-b border-line">
      {rows.map(([t, d]) => (<div key={t} className="grid gap-x-10 gap-y-1 border-t border-line py-4 md:grid-cols-[minmax(0,16rem)_1fr]"><dt className="font-semibold text-navy">{t}</dt><dd className="max-w-[68ch]">{d}</dd></div>))}
    </dl>
  )
}
