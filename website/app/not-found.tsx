import Link from "next/link"

export default function NotFound() {
  return (
    <div className="flex min-h-[70svh] flex-col justify-center bg-mist">
      <div className="wrap py-16">
        <h1 className="h1 max-w-[14ch]">This page does not exist</h1>
        <p className="lead mt-5">The address may have changed. This website now covers pharma intermediates and APIs only.</p>
        <div className="mt-8 flex flex-wrap gap-3"><Link href="/pharma-intermediates" className="btn btn-primary">See pharma intermediates</Link><Link href="/" className="btn btn-line">Home page</Link></div>
      </div>
    </div>
  )
}
