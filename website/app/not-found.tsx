import Link from "next/link"

export default function NotFound() {
  return (
    <div className="wrap section">
      <h1 className="h1">This page does not exist</h1>
      <p className="lead mt-4">The address may have changed. You can look the product up by name or CAS number.</p>
      <Link href="/products" className="btn btn-primary mt-8">Search products</Link>
    </div>
  )
}
