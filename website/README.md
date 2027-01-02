# Sheetal Mediscience website

## Run it on your computer

```
npm install
npm run dev
```

Open http://localhost:3000.

## Change the content

| What | File |
| --- | --- |
| Phone, email, address, hours | `lib/site.ts` |
| Products | `lib/catalogue/intermediates.ts` |
| Guides | `lib/guides.tsx` |
| PDF catalogue | made from the page `/catalogue`, see below |
| Page text | `app/<page>/page.tsx` |
| Logo files used on the site | `public/brand/` |

The website covers pharma intermediates and APIs only. Do not add prices, stock, certifications or capacity unless they are confirmed.

A product without `molecule: true` shows its illustration only. With it, the product also needs a model in `lib/catalogue/molecules.json`, a drawing in `public/structures/<slug>.svg`, a bolder one in `public/structures/small/` and a share picture in `public/images/share/<slug>.jpg`.

After changing page texts, set the date `updated` in `lib/site.ts`. Search engines read it from the sitemap. The summary for AI assistants at `/llms.txt` updates itself.

After changing products or contact details, make the PDF catalogue again: run the site, open `/catalogue` in Chrome, print to PDF with "Background graphics" on, and save it as `public/sheetal-mediscience-catalogue.pdf`.

## How changes go live

Push to `main`. Two things then start at the same time:

1. GitHub checks the code style, builds the site, and tests every page, link and the enquiry form (`.github/workflows/website-checks.yml`).
2. Vercel builds the new version.

The live site changes only after both succeed. If either one fails, the current site stays online as it is. Look at the **Actions** tab on GitHub or **Deployments** in Vercel to see what went wrong.

Other branches never change the live site. Vercel gives each one its own preview address.

To run the same checks on your computer: `npm run lint`, `npm run build`, then `npm test`.

## Settings on Vercel

Set these in Vercel under **Settings > Environment Variables**, then redeploy. `.env.example` lists them all. For your own computer, copy it to `.env.local`. Never commit real passwords or keys.

- `NEXT_PUBLIC_SITE_URL`: the address of the live site, already set to `https://www.sheetalmediscience.com`. Without it, search engines are told not to list the site. If the address ever changes, change it in `.github/workflows/website-checks.yml` too.
- `GOOGLE_SITE_VERIFICATION` and `BING_SITE_VERIFICATION` (optional): the codes from Google Search Console and Bing Webmaster Tools that prove the site is yours.
- Email: either `RESEND_API_KEY`, or the `SMTP_*` values. With Resend, `CONTACT_FROM` is the sender address and needs a domain that is verified in Resend. Without it, the test sender `onboarding@resend.dev` is used, which only delivers to the address of the Resend account, so set `CONTACT_TO` to that address. Until one is set, the enquiry form does not send. It offers the buyer WhatsApp or email instead, with their details filled in.
