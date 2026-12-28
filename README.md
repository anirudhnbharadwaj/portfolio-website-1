<h1 align="center">anirudhnbharadwaj.vercel.app</h1>

<p align="center">
  The personal site of <a href="https://anirudhnbharadwaj.vercel.app">Anirudh Narasimha Bharadwaj</a>.
  Deep learning for 3D medical imaging: deformable registration, generative MRI enhancement, efficient foundation models.
</p>

<p align="center">
  <a href="https://anirudhnbharadwaj.vercel.app"><img src="https://img.shields.io/badge/live-anirudhnbharadwaj.vercel.app-0B1220?style=flat-square&logo=vercel&logoColor=white" alt="Live site" /></a>
  <img src="https://img.shields.io/badge/Next.js-15-000000?style=flat-square&logo=nextdotjs&logoColor=white" alt="Next.js 15" />
  <img src="https://img.shields.io/badge/React-19-087EA4?style=flat-square&logo=react&logoColor=white" alt="React 19" />
  <img src="https://img.shields.io/badge/TypeScript-strict-3178C6?style=flat-square&logo=typescript&logoColor=white" alt="TypeScript strict" />
  <a href="https://github.com/anirudhnbharadwaj/portfolio-website-1/actions/workflows/ci.yml"><img src="https://github.com/anirudhnbharadwaj/portfolio-website-1/actions/workflows/ci.yml/badge.svg" alt="CI" /></a>
</p>

<p align="center">
  <a href="https://anirudhnbharadwaj.vercel.app">
    <img src=".github/preview.png" alt="The landing page of anirudhnbharadwaj.vercel.app" width="900" />
  </a>
</p>

## What this is

A research portfolio, not a template. Every number on the site (Dice scores, parameter counts,
folded voxel fractions, case counts) traces back to a manuscript, a report, or a per-case CSV, and
each project page states the protocol behind it.

The content lives in typed modules under `src/lib/content/` rather than in a CMS or inline in JSX.
That is deliberate. One paper's numbers show up on the home page, on the work page and inside the
terminal widget, and they are read from a single object so the three always agree.

News lives in `news.ts`, projects in `project-details.ts`, papers in `research.ts`, writing in `notes.ts`.

## Routes

| Route | What it holds |
|---|---|
| `/` | Overview, news, the current paper, selected projects and figures |
| `/work` | The two papers in full, with figures, scope and protocol |
| `/projects` and `/projects/[id]` | Twelve projects, led by BALM and identity-certified MRI |
| `/notes` and `/notes/[id]` | Writing, newest first |
| `/about` | Origin, motivation, astrophotography, the non-research half |
| `/contact` | Ways to get in touch |

Three API routes sit behind it. `/api/track` takes analytics events, `/api/stats` reads them back
and is guarded by a token, and `/api/chat` answers from a curated retrieval index, with
optional live replies when a language model key is configured.

## Built with

Next.js 15 (App Router), React 19, TypeScript, Tailwind CSS, framer-motion, next-themes,
@react-three/fiber and drei for the hero, lucide-react, sharp. Deployed on Vercel.

## Running it

```bash
npm ci
npm run dev
```

Node 20 or newer, which `engines` enforces. CI and production both run 24.

The site builds and runs with no environment variables at all. Everything below is optional.

| Variable | Needed for | Without it |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | Canonical URLs and OG tags | Falls back to `VERCEL_PROJECT_PRODUCTION_URL` |
| `KV_REST_API_URL` and `KV_REST_API_TOKEN` | Storing analytics events | Events are accepted and dropped |
| `ANALYTICS_TOKEN` | Reading `/api/stats` | The endpoint returns 503 |
| `ANALYTICS_SALT` | Salting the visitor hash | A random per process salt is used |
| `ANTHROPIC_API_KEY` | Live chat replies | Curated retrieval answers instead |

Copy `.env.example` to `.env.local` to get started. The `UPSTASH_REDIS_REST_*` names are accepted as
aliases for the `KV_*` pair, because Vercel's Marketplace integration injects those instead.

## Privacy-first analytics

Self-hosted, about sixty lines, built to answer one question: which parts of this site do people
actually read. It records the path, which sections scrolled into view, dwell time, outbound link
clicks, the referrer, a coarse device class, and country or region.

Privacy is built in: IP addresses, email addresses and cross-site identifiers stay out of the data,
and everything is first party. A visitor is represented by a hash salted with a value that rotates
every day, so visits on two days are two separate rows. Dwell time is sent with `sendBeacon`, which
keeps the sample when a visitor navigates away, and the timer runs while the tab is visible.

## Engineering notes

Design decisions worth keeping:

- The lightbox is portalled to `document.body`. Several ancestors are transformed by framer-motion,
  and a transformed ancestor becomes the containing block for `position: fixed` descendants.
  The portal keeps the overlay full screen from any card.
- The carousel waits until the pointer has actually moved before calling `setPointerCapture`.
  This keeps every figure clickable while the carousel stays draggable.
- Color tokens are defined separately for each theme so that muted text meets
  the contrast standard on both backgrounds.
- The footer breaks at `min-[1140px]`, the measured width where both halves fit.

## Deployment

Vercel builds on every push to `main` through its Git integration. GitHub Actions runs typecheck,
lint and build as a quality gate, which keeps deployment in one place and the repository free of
deployment secrets.

`vercel.json` sets the security headers (HSTS, `X-Content-Type-Options`, `Referrer-Policy`,
`X-Frame-Options`, `Permissions-Policy`) along with the cache policy: immutable for hashed assets,
revalidated for media, `no-store` for API routes.

The previous version of the site is preserved at the `v1-original-site` tag.

## License

Copyright Anirudh N Bharadwaj, all rights reserved. This covers the writing, the figures, the
photographs and the research results.

If you want to reuse something structural, like the analytics route, the lightbox or the carousel
pointer handling, please get in touch. I am glad to share.

<p align="center">
  <a href="https://anirudhnbharadwaj.vercel.app"><b>anirudhnbharadwaj.vercel.app</b></a>
  &nbsp;&middot;&nbsp;
  <a href="mailto:anirudhbharadwaj13@gmail.com">anirudhbharadwaj13@gmail.com</a>
</p>
