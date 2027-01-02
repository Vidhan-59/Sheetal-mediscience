import type { Metadata } from "next"
import { shareImg } from "@/lib/images"
import { site } from "@/lib/site"

/** Title (under 60 characters), description (140 to 155), canonical address and share card for one page. */
export function pageMeta(path: string, title: string, description: string, share = "home"): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { title, description, url: path, siteName: site.name, type: "website", locale: "en_IN", images: [{ url: shareImg(share), width: 1200, height: 630 }] },
    twitter: { card: "summary_large_image" },
  }
}

/** Breadcrumb data for search engines. */
export const crumbs = (list: [name: string, path: string][]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [["Home", "/"], ...list].map(([name, path], i) => ({ "@type": "ListItem", position: i + 1, name, item: `${site.url}${path}` })),
})
