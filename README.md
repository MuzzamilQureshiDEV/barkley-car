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
3. **Logo** — done: official logo in `public/brand/` (emblem for the header, full badge for the
   footer); favicons are `src/app/icon.png` and `src/app/apple-icon.png`.
4. **Form email** — get a free access key at [web3forms.com](https://web3forms.com) for
   barkleycarpentry2025@gmail.com, then add it on GitHub as a repository **variable** named
   `WEB3FORMS_KEY` (Settings → Secrets and variables → Actions → Variables) and re-run the deploy.
   Until then, the forms open the visitor's email app with their details filled in.
5. **Domain** — for a custom domain, set it under Settings → Pages, and in the workflow set
   `NEXT_PUBLIC_BASE_PATH` to empty and `NEXT_PUBLIC_SITE_URL` to the domain.

## Hosting (GitHub Pages)

The site is a static export (`out/`). `.github/workflows/deploy.yml` builds and publishes it on
every push to `main`. One-time setup: **Settings → Pages → Build and deployment → Source:
GitHub Actions**.

## Where things live

- `src/lib/site.ts` — all business details, projects, services, reviews, towns.
- `src/components/*` — one file per section.
- `src/lib/submit.ts` — form → email (validation, honeypot, Web3Forms / email-app fallback).
- `src/lib/image-loader.ts` — image sizing for static hosting.
- `src/app/layout.tsx` — fonts, SEO metadata and LocalBusiness JSON-LD.
