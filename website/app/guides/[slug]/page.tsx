import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { Enquire } from "@/components/enquire"
import { JsonLd } from "@/components/json-ld"
import { PageHead } from "@/components/page-head"
import { getGuide, guides } from "@/lib/guides"
import { pageMeta } from "@/lib/seo"
import { site } from "@/lib/site"

type Props = { params: Promise<{ slug: string }> }
export const dynamicParams = false
export const generateStaticParams = () => guides.map(({ slug }) => ({ slug }))

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const g = getGuide((await params).slug)
  return g ? pageMeta(`/guides/${g.slug}`, g.meta, g.description) : {}
}

export default async function GuidePage({ params }: Props) {
  const g = getGuide((await params).slug)
  if (!g) notFound()
  const path = `/guides/${g.slug}`
  return (
    <>
      <PageHead title={g.title} path={[["Guides", "/guides"], [g.title, path]]}>{g.lead}</PageHead>
      <div className="wrap section grid grid-cols-[minmax(0,1fr)] gap-x-16 gap-y-12 lg:grid-cols-[minmax(0,1fr)_19rem]">
        <article className="article">
          {g.body}
          <p className="!mt-14 text-base text-slate">Checked on <time dateTime={g.date}>{new Date(g.date).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" })}</time>. General information for buyers, not regulatory advice.</p>
        </article>
        <aside className="self-start lg:sticky lg:top-28">
          <h2 className="h3">More guides</h2>
          <ul className="mt-3 border-b border-line">{guides.filter((x) => x !== g).map((x) => <li key={x.slug} className="border-t border-line"><Link className="block py-3.5 font-medium leading-snug text-navy underline-offset-4 hover:text-blue hover:underline" href={`/guides/${x.slug}`}>{x.title}</Link></li>)}</ul>
        </aside>
      </div>
      <Enquire />
      <JsonLd data={{ "@context": "https://schema.org", "@type": "Article", headline: g.title, description: g.description, datePublished: g.date, dateModified: g.date, mainEntityOfPage: `${site.url}${path}`, author: { "@id": `${site.url}/#organization` }, publisher: { "@id": `${site.url}/#organization` } }} />
    </>
  )
}
