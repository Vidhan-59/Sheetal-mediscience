import type { MetadataRoute } from "next"
import { products } from "@/lib/catalogue"
import { guides } from "@/lib/guides"
import { shareImg } from "@/lib/images"
import { productPath, site } from "@/lib/site"

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/pharma-intermediates", "/apis", "/quality", "/supply", "/guides", ...guides.map((g) => `/guides/${g.slug}`), "/about", "/contact", "/request-a-quote", "/privacy", "/terms"].map((path) => ({ url: `${site.url}${path}`, lastModified: guides.find((g) => path === `/guides/${g.slug}`)?.date ?? site.updated }))
  return [...pages, ...products.map((p) => ({ url: `${site.url}${productPath(p.slug)}`, lastModified: site.updated, images: [`${site.url}${shareImg(p.slug)}`] }))]
}
