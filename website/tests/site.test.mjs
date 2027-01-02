// Starts the built website and checks it the way a visitor would use it.
// Run `npm run build` first, then `npm test`.
import assert from "node:assert/strict"
import { spawn } from "node:child_process"
import { createServer } from "node:net"
import { after, before, test } from "node:test"
import { fileURLToPath } from "node:url"

const root = fileURLToPath(new URL("..", import.meta.url))
let base = ""
let server
let log = ""

/** Asks the system for a port that is free right now. */
const freePort = () =>
  new Promise((resolve, reject) => {
    const probe = createServer()
    probe.once("error", reject)
    probe.listen(0, "127.0.0.1", () => {
      const { port } = probe.address()
      probe.close(() => resolve(port))
    })
  })

before(async () => {
  const port = await freePort()
  base = `http://127.0.0.1:${port}`
  server = spawn(process.execPath, ["node_modules/next/dist/bin/next", "start", "-H", "127.0.0.1", "-p", String(port)], {
    cwd: root,
    // Empty values win over any .env file, so these tests can never send an email.
    env: { ...process.env, RESEND_API_KEY: "", CONTACT_FROM: "", SMTP_HOST: "", SMTP_USER: "", SMTP_PASS: "" },
  })
  server.stdout.on("data", (d) => (log += d))
  server.stderr.on("data", (d) => (log += d))
  for (let i = 0; i < 120; i++) {
    if (server.exitCode !== null) break
    if (await fetch(base).then((r) => r.ok, () => false)) return
    await new Promise((r) => setTimeout(r, 250))
  }
  throw new Error(`The website did not start:\n${log}`)
})

after(() => server?.kill())

const plain = (s) => s.replaceAll("&amp;", "&").replaceAll("&#x27;", "'")

test("every page opens, and no link or image on it is broken", async () => {
  const sitemap = await (await fetch(`${base}/sitemap.xml`)).text()
  const pages = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname)
  assert.ok(pages.length >= 20, `the sitemap lists only ${pages.length} pages`)

  const linked = new Set()
  const titles = new Set()
  const descriptions = new Set()
  for (const page of pages) {
    const res = await fetch(base + page)
    const html = await res.text()
    assert.equal(res.status, 200, `${page} answered ${res.status}`)
    assert.equal(html.match(/<h1[\s>]/g)?.length, 1, `${page} should have one main heading`)
    for (const [, path] of html.matchAll(/(?:href|src)="(\/[^"/][^"]*)"/g)) linked.add(path.replaceAll("&amp;", "&").split("#")[0])
    for (const [, set] of html.matchAll(/srcset="([^"]+)"/gi)) for (const part of set.split(", ")) linked.add(part.split(" ")[0])
    for (const [, url] of html.matchAll(/property="og:image" content="([^"]+)"/g)) linked.add(new URL(url).pathname)

    // What search engines show: one title and one description per page, short enough to be read in full.
    const title = plain(html.match(/<title>([^<]*)<\/title>/)?.[1] ?? "")
    const description = plain(html.match(/<meta name="description" content="([^"]*)"/)?.[1] ?? "")
    assert.ok(title.length > 10 && title.length < 60, `${page}: the title has ${title.length} characters`)
    assert.ok(description.length >= 140 && description.length <= 155, `${page}: the description has ${description.length} characters`)
    titles.add(title)
    descriptions.add(description)
    for (const [, data] of html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)) JSON.parse(data)
  }
  assert.equal(titles.size, pages.length, "two pages share a title")
  assert.equal(descriptions.size, pages.length, "two pages share a description")

  const broken = []
  for (const path of linked) {
    const res = await fetch(base + path)
    await res.arrayBuffer()
    if (res.status !== 200) broken.push(`${path} (${res.status})`)
  }
  assert.deepEqual(broken, [])
})

test("search engines get the right address, or are kept out when none is set", async () => {
  const site = process.env.NEXT_PUBLIC_SITE_URL
  const robots = await (await fetch(`${base}/robots.txt`)).text()
  const home = await (await fetch(base)).text()
  if (!site) {
    assert.match(robots, /^Disallow: \/$/m)
    assert.match(home, /<meta name="robots" content="noindex/)
    return
  }
  assert.ok(robots.includes(`Sitemap: ${site}/sitemap.xml`), robots)
  assert.doesNotMatch(robots, /^Disallow: \/$/m)
  assert.doesNotMatch(home, /noindex/)
  assert.ok(home.includes(`<link rel="canonical" href="${site}"`), "the home page names the wrong address")
})

test("old product addresses lead to the new ones", async () => {
  const go = async (path) => {
    const res = await fetch(base + path, { redirect: "manual" })
    return [res.status, new URL(res.headers.get("location"), base).pathname]
  }
  assert.deepEqual(await go("/products"), [308, "/pharma-intermediates"])
  assert.deepEqual(await go("/products/diphenyl-acetonitrile"), [308, "/pharma-intermediates/diphenyl-acetonitrile"])
})

test("an unknown address shows the not-found page", async () => {
  assert.equal((await fetch(`${base}/no-such-page`)).status, 404)
})

const enquiry = { kind: "quote", product: "2-Mercapto Benzimidazole (CAS 583-39-1)", quantity: "5 kg", grade: "98%", country: "India", name: "Test Buyer", company: "Test Labs", email: "buyer@example.com", elapsed: 9000 }
let visitor = 0
/** Each call comes from a new visitor, so the limit per visitor does not get in the way. */
const send = (body, { origin = base, from = `10.0.0.${++visitor}` } = {}) =>
  fetch(`${base}/api/enquiry`, {
    method: "POST",
    headers: { "Content-Type": "application/json", Origin: origin, "X-Forwarded-For": from },
    body: typeof body === "string" ? body : JSON.stringify(body),
  })

test("the enquiry form names the fields that need fixing", async () => {
  const fields = async (body) => {
    const res = await send(body)
    assert.equal(res.status, 400)
    return Object.keys((await res.json()).fieldErrors).sort()
  }
  assert.deepEqual(await fields({ ...enquiry, email: "not an email" }), ["email"])
  assert.deepEqual(await fields({ ...enquiry, quantity: "", country: "", company: "" }), ["company", "country", "quantity"])
})

test("the enquiry form refuses other websites, huge requests and floods", async () => {
  assert.equal((await send(enquiry, { origin: "https://other.example" })).status, 403)
  assert.equal((await send({ ...enquiry, documents: Array(100_000).fill(1) })).status, 413)
  assert.equal((await send("{broken")).status, 400)
  const flood = []
  for (let i = 0; i < 6; i++) flood.push((await send({}, { from: "10.9.9.9" })).status)
  assert.deepEqual(flood, [400, 400, 400, 400, 400, 429])
})

test("a buyer is told when the enquiry could not be emailed", async () => {
  assert.equal((await send(enquiry)).status, 503)
})
