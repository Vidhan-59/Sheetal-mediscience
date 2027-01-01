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
| Products | `lib/products.ts` (add a drawing to `public/structures/<slug>.svg`) |
| Page text | `app/<page>/page.tsx` |
| Logo files used on the site | `public/brand/` |

Do not add prices, stock, certifications or capacity unless they are confirmed.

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
- Email: either `RESEND_API_KEY` and `CONTACT_FROM`, or the `SMTP_*` values. Until one is set, the enquiry form does not send. It offers the buyer WhatsApp or email instead, with their details filled in.
