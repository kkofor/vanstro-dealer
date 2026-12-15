# VanStro Dealer — Page Mockups

Design prototypes for three VanStro (vanstro.ca) pages, viewed side by side at desktop and mobile widths. It is a standalone Next.js app for design review only. It does not connect to the live storefront, ERP, or any API.

## Pages

The mockup viewer (`components/mockup-viewer.tsx`) has three tabs:

| Tab | Component | What it shows |
|---|---|---|
| B15 product page | `components/b15-product-page.tsx` | Visual and funnel redesign of the Base Cabinet B15 page (`/products/base-cabinet-b15-253/`): gallery, buy panel, spec dossier, warranty accordion, cabinet hotspots |
| Dealer page | `components/dealer-landing-page.tsx` | Dealer service page: measuring, installation, booking modal, Winnipeg warehouse map |
| RTA catalog | `components/landing-page.tsx` | RTA kitchen cabinet and vanity buying page, with quote modal and video guides |

Each tab can be viewed in four frames: side-by-side, 1440px desktop, 390px iPhone, and native responsive. There are zoom controls as well.

Static data lives in `components/*-data.ts` and `components/vanstro-images.ts`. Images are in `src/assets/images/` and `public/assets/`.

## Run locally

Requires Node.js 20+.

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
npm run lint
```

## Environment

`.env.example` lists `GEMINI_API_KEY` and `APP_URL`. These come from the Google AI Studio template this project started from. The pages do not call Gemini, so neither variable is needed to run the mockups locally.

## Stack

Next.js 15 (App Router), React 19, TypeScript, Tailwind CSS 4, `motion`, `lucide-react`.

## Status

Prototype only. Approved designs were rebuilt inside the main storefront repository. This repo is not deployed to vanstro.ca.
