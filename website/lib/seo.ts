import type { Metadata } from "next"
import { site } from "@/lib/site"

/** Title, description, canonical and share-card text for one page. */
export function pageMeta(path: string, title: string, description: string): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { title, description, url: path, siteName: site.name, type: "website", locale: "en_IN" },
  }
}
