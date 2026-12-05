# Barkley Carpentry — website

One-page site for Barkley Carpentry (custom woodwork, Pilot Point, TX).
Next.js 16 (App Router) · Tailwind CSS 4 · Framer Motion · lucide-react.

## Run

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## Before launch

1. **Reviews** — paste Robert, Seun, Alecia and Barb's Google reviews *verbatim* into `reviews` in
   `src/lib/site.ts` (placeholders are there now), and set `googleReviews` to the real Google review link.
2. **Photos** — the gallery, hero, about and "difference" images are Unsplash placeholders. Put real
   project photos in `public/work/` and change each `src` in `src/lib/site.ts` (e.g. `"/work/mantel.jpg"`).
   `next/image` serves them as AVIF/WebP automatically. Remove the `&w=` suffixes in the components if
   you switch to local files.
3. **Logo** — `src/components/brand.tsx` has an SVG recreation of the house/roof mark. Swap in the
   official logo file when available.
4. **Form email** — copy `.env.example` to `.env.local` (or set the vars on your host) with a
   [Resend](https://resend.com) API key and a verified sender domain. Without it the forms show a
   "call or text instead" message.
5. **Domain** — `site.url` in `src/lib/site.ts` drives canonical URLs, Open Graph and schema.

## Where things live

- `src/lib/site.ts` — all business details, projects, services, reviews, towns.
- `src/components/*` — one file per section.
- `src/app/api/quote/route.ts` — form → email endpoint (validation, honeypot, Resend).
- `src/app/layout.tsx` — fonts, SEO metadata and LocalBusiness JSON-LD.
