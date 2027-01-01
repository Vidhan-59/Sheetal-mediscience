export function PageHead({ title, children }: { title: string; children?: React.ReactNode }) {
  return (
    <div className="bg-mist">
      <div className="wrap py-12 md:py-16">
        <h1 className="h1 max-w-[22ch]">{title}</h1>
        {children && <div className="lead mt-5">{children}</div>}
      </div>
    </div>
  )
}
