# Kanya and SA Travels — Official Demo Website

A premium, mobile-first Next.js (App Router) website for **Kanya and SA Travels**, a Kanyakumari-based tour and chauffeur-driven taxi agency serving Tamil Nadu and Kerala.

## Highlights
- **Kanyakumari-Inspired Aesthetic**: Ocean navy (`#0B1E33`), coastal teal (`#0D6E6E`), warm sunrise orange/gold (`#EA580C` / `#F59E0B`), and soft alabaster (`#FBF9F5`) paired with `Playfair Display`, `Plus Jakarta Sans`, and `Noto Sans Tamil`.
- **Centralised Data Architecture** (`src/data/`):
  - `src/data/site-config.ts`: Phone (`+91 98765 43210`), WhatsApp number, email, address, working hours, seasonal offer banner, stats, and `buildWhatsAppUrl()`.
  - `src/data/packages.ts`: Tour packages, categories (`family`, `honeymoon`, `pilgrimage`, `group`), day-wise itineraries, inclusions/exclusions, and galleries.
  - `src/data/vehicles.ts`: Fleet specifications, per-km / local package rates, and preset routes for the live Fare Estimator.
  - `src/data/destinations.ts`: Top 7 Kanyakumari landmarks and 8 Tamil Nadu / Kerala destination guides.
  - `src/data/site-content.ts`: Why Choose Us, 3-step booking flow, testimonials, gallery items, FAQs, team, and certifications.
  - `src/data/translations.ts`: Bilingual English (`en`) & Tamil (`ta`) UI copy.
- **Zero-Backend WhatsApp Conversions**: Quick Enquiry Bar, Trip Planner Modal (`<dialog>`), Package Detail Enquiry Form, Taxi Fare Estimator, Contact Form, Floating WhatsApp CTA, and Sticky Mobile Call/Book Bar all open WhatsApp with cleanly formatted trip details.
- **SEO Ready**: `TravelAgency` JSON-LD schema, Open Graph metadata, `/sitemap.xml`, `/robots.txt`, and semantic landmarks.

## Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Production Build Check

```bash
npm run lint
npm run build
npm run start
```

## Deploying to Vercel

1. Push this repository to GitHub, GitLab, or Bitbucket.
2. Go to [vercel.com/new](https://vercel.com/new) and import the repository.
3. Keep the default **Next.js** framework preset (`npm run build`).
4. Click **Deploy** — all static routes, dynamic `/packages/[slug]` pages, `/sitemap.xml`, and `next/image` optimization work out of the box on Vercel.
5. To swap contact info or seasonal offers later, edit `src/data/site-config.ts`.
