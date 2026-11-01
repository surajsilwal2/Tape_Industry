# Hetauda Tapes & Adhesives — company website

Static brochure site built with **Next.js 14 (App Router) + TypeScript + Tailwind CSS**.
No database, no forms, no API routes.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start
```

## Structure

```
src/
  app/            layout.tsx + one folder per page (/, about, products, contact)
  components/     Header, Footer, HeroCarousel, Media, SectionHeading, PageHero, CtaBand, icons
  data/           ALL text and numbers (site.ts, home.ts, about.ts, products.ts)
public/images/    put your real photos here
```

## Replacing dummy content

1. **Company details** (phone, email, address, hours, founding year): edit `src/data/site.ts`.
   Years of service is calculated from `established`.
2. **Page text, team, tours, products, machines**: edit the matching file in `src/data/`.
3. **Photos**: copy a file into `public/images/` and set the item's `image` field, e.g. `image: "/images/ceo.jpg"`.
   Items without `image` show a placeholder. `<Media src="/images/x.jpg" ... />` works anywhere.
4. **Map**: replace the `Media` map placeholder in `src/app/contact/page.tsx` with a Google Maps iframe.

## Adding a page

Create `src/app/<name>/page.tsx` and add `{ href, label }` to `nav` in `src/data/site.ts`.

## Deploy

Works on Vercel as-is. For a self-hosted server run `npm run build && npm start`
(or add `output: "standalone"` in `next.config.mjs` for a small Docker image).
