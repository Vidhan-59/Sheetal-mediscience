import { Suspense } from "react"
import { ContactBand } from "@/components/contact-band"
import { PageHead } from "@/components/page-head"
import { ProductBrowser } from "@/components/product-browser"
import { ProductList } from "@/components/product-list"
import { products } from "@/lib/products"
import { pageMeta } from "@/lib/seo"

export const metadata = pageMeta("/products", "Pharma Intermediates and Catalysts by CAS Number", "Pharma intermediates, phase transfer catalysts, Wittig salts and excipients with CAS numbers, formulas and structures. Request a quotation from Ahmedabad, India.")

export default function ProductsPage() {
  return (
    <>
      <PageHead title="Products">Search by name, synonym or CAS number, or by the API you make. Grades shown are typical; the final specification is agreed per order.</PageHead>
      <div className="wrap py-12 md:py-16">
        <Suspense fallback={<ProductList items={products} />}><ProductBrowser /></Suspense>
      </div>
      <ContactBand title="Need something not listed?" text="Send the name or CAS number. We will tell you whether we can source it, and to which specification." />
    </>
  )
}
