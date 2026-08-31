<h1 align="center">anirudhnbharadwaj.vercel.app</h1>

<p align="center">
  The personal site of <a href="https://anirudhnbharadwaj.vercel.app">Anirudh Narasimha Bharadwaj</a> &mdash;
  medical image computing, deformable registration, and implicit neural representations.
</p>

<p align="center">
  <a href="https://anirudhnbharadwaj.vercel.app"><img src="https://img.shields.io/badge/live-anirudhnbharadwaj.vercel.app-0B1220?style=flat-square&logo=vercel&logoColor=white" alt="Live site" /></a>
  <img src="https://img.shields.io/badge/Next.js-15-000000?style=flat-square&logo=nextdotjs&logoColor=white" alt="Next.js 15" />
  <img src="https://img.shields.io/badge/React-19-087EA4?style=flat-square&logo=react&logoColor=white" alt="React 19" />
  <img src="https://img.shields.io/badge/TypeScript-strict-3178C6?style=flat-square&logo=typescript&logoColor=white" alt="TypeScript strict" />
  <a href="https://github.com/anirudhnbharadwaj/portfolio-website-1/actions/workflows/ci.yml"><img src="https://github.com/anirudhnbharadwaj/portfolio-website-1/actions/workflows/ci.yml/badge.svg" alt="CI" /></a>
</p>

---

## What this is

A research portfolio rather than a template. Every number on it &mdash; Dice scores, parameter
counts, folded-voxel fractions, case counts &mdash; is traceable to a manuscript, a report, or a
per-case CSV, and the pages say where a result is second-best as readily as where it is first.

The content lives in typed modules under `src/lib/content/`, not in a CMS and not inline in JSX.
That is the point: one paper's numbers appear on the home page, the work page and in the terminal,
and they are read from a single object so the three cannot drift apart.

## Routes

| Route | What it holds |
|---|---|
| `/` | Overview, the current claim, portrait, selected figures |
| `/work` | The two papers in full: problem, approach, findings, and an explicit scope-and-limits panel |
| `/projects` &middot; `/projects/[id]` | Ten projects, each rebuilt from its own report |
| `/notes` &middot; `/notes/[id]` | Writing, newest first |
| `/about` | Origin, motivation, astrophotography, and the non-research half |
| `/contact` | The ways to reach me |

Three API routes back the site: `/api/track` (ingest), `/api/stats` (token-guarded read), and
`/api/chat`, which is dormant unless an Anthropic key is present and otherwise answers from a
curated retrieval index at no cost.

## Built with

**Next.js 15** App Router &middot; **React 19** &middot; **TypeScript** &middot; **Tailwind CSS**
&middot; **framer-motion** &middot; **next-themes** &middot; **@react-three/fiber** and **drei** for
the hero &middot; **lucide-react** &middot; **sharp** &middot; deployed on **Vercel**

## Running it

```bash
npm ci
npm run dev
```

Node 20 or newer (`engines` enforces it; CI and production both run 24). The site builds and runs
with no environment variables at all &mdash; every integration below degrades to a no-op rather
than failing.

| Variable | Needed for | Without it |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | Canonical URLs, OG tags | Falls back to `VERCEL_PROJECT_PRODUCTION_URL` |
| `KV_REST_API_URL` / `KV_REST_API_TOKEN` | Storing analytics events | Events are accepted and dropped |
| `ANALYTICS_TOKEN` | Reading `/api/stats` | The endpoint returns 503 |
| `ANALYTICS_SALT` | Salting the visitor hash | A per-process random salt is used |
| `ANTHROPIC_API_KEY` | Live chat replies | Curated retrieval answers instead |

Copy `.env.example` to `.env.local` to start. The Upstash variable names
(`UPSTASH_REDIS_REST_*`) are accepted as aliases, because Vercel's Marketplace integration injects
those rather than the `KV_*` pair.

## Analytics, and what it deliberately does not collect

Self-hosted, roughly 60 lines, and built to answer one question: which parts of this site do
people actually read. It records the path, which sections scrolled into view, dwell time, outbound
link clicks, referrer, a coarse device class, and country or region.

It does **not** store IP addresses, and there is no email capture, no cross-site identifier and no
third-party tracker in the payload. A visitor is identified by a hash salted with a value that
rotates daily, so the same person on two different days is two different rows and cannot be
followed across them. Dwell is sent with `sendBeacon` so navigating away does not lose the sample,
and the timer is gated on tab visibility so a backgrounded tab does not accrue reading time.

## Notes on the build

A few decisions in here were expensive to arrive at and are easy to undo by accident:

- **Lightbox is portalled to `document.body`.** Several ancestors are transformed by
  framer-motion, and a transformed ancestor becomes the containing block for `position: fixed`
  descendants. Rendered in place, the overlay covers its own card and gets clipped.
- **The carousel defers `setPointerCapture` until the pointer has actually moved.** Capturing on
  `pointerdown` retargets the subsequent `click`, which silently broke every figure on the site.
- **Colour tokens are defined per theme, not shared.** A single muted grey that passed contrast on
  one background failed it on the other.
- **The footer breaks at `min-[1140px]`,** a measured width where both halves fit, not a stock
  breakpoint.

## Deployment

Vercel builds on push to `main` via its Git integration. GitHub Actions runs typecheck, lint and
build as a quality gate only &mdash; it deliberately does not deploy, which would build twice and
require a Vercel token in repository secrets for no benefit.

`vercel.json` sets the security headers (HSTS, `X-Content-Type-Options`, `Referrer-Policy`,
`X-Frame-Options`, `Permissions-Policy`) and the cache policy: immutable for hashed assets,
revalidated for media, `no-store` for API routes.

The previous version of this site is preserved at the `v1-original-site` tag.

## Licence

There is no licence file attached, which means default copyright: all rights reserved. That is
deliberate for the written content, the figures, the photographs and the research results.

If you want to reuse something structural &mdash; the analytics route, the lightbox, the carousel
pointer handling &mdash; ask me and the answer is almost certainly yes.

<p align="center">
  <a href="https://anirudhnbharadwaj.vercel.app"><b>anirudhnbharadwaj.vercel.app</b></a>
  &nbsp;&middot;&nbsp;
  <a href="mailto:anirudhbharadwaj13@gmail.com">anirudhbharadwaj13@gmail.com</a>
</p>
