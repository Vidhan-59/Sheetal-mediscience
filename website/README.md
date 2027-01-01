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

## Before going live

Copy `.env.example` to `.env.local` and fill it in, or set the same names with your host.

- `NEXT_PUBLIC_SITE_URL`: the final address. Until it is set, search engines are told not to list the site.
- Email: either `RESEND_API_KEY` and `CONTACT_FROM`, or the `SMTP_*` values. Until one is set, the enquiry form does not send. It offers the buyer WhatsApp or email instead, with their details filled in.

Check before each release: `npm run build` and `npm run lint`.
