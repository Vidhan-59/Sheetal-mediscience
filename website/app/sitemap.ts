import type { MetadataRoute } from "next"
import { products } from "@/lib/products"
import { site } from "@/lib/site"

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/products", "/apis", "/quality", "/about", "/contact", "/request-a-quote", "/privacy", ...products.map((p) => `/products/${p.slug}`)].map((path) => ({ url: `${site.url}${path}` }))
}
