# dsethiopia.org — first draft

The partner-facing website for **Digital Strategies Ethiopia**, the digital department of Great Commission Ministry Ethiopia.
Tagline: *Saturating Ethiopia. Inspiring Africa.*

This is a first draft: structure, components and real content from the DS reports are in place. Brand colours, logo,
photos and a few links still need final values (see `docs/CONTENT-TODO.md`).

## Stack

| Layer | Choice |
| --- | --- |
| Framework | Next.js 16 (App Router, Cache Components, every page prerendered as static HTML) |
| Styling | Tailwind CSS 4 with design tokens as CSS variables (`src/app/globals.css`) |
| Components | shadcn-style components you own (`src/components/ui`), plus site components (`src/components/site`) |
| Fonts | Google Sans (Latin + Ethiopic), self-hosted from npm via Fontsource (no Google Fonts request) |
| Icons | Iconoir via `iconoir-react` (tree-shaken, only used icons ship) — iconoir.com |
| Forms | `/api/partner` route handler → email (Resend), Google Sheet and Telegram, all optional |
| Analytics | Plausible, enabled by one environment variable |
| Hosting | Vercel |

Runtime dependencies are deliberately few: `next`, `react`, `react-dom`, `clsx`, `tailwind-merge`,
`class-variance-authority`, `iconoir-react` and one Fontsource font package.

## Run it

```bash
npm install
cp .env.example .env.local   # optional
npm run dev                  # http://localhost:3000
npm run build && npm start   # production build
```

Node.js 20.9 or newer is required.

## Where things live

```
src/
  app/                    one folder per page (Home, Our Work, Impact, For Churches, Gara Hub,
                          Partner, Resources, About, Give), case studies at /impact/[slug],
                          the partner form API at /api/partner, sitemap and robots
  components/ui/          primitives: button, card, badge, form fields
  components/site/        header, footer, hero visual, stat row, pillar cards, case-study card,
                          campaign gallery, platforms grid, movements mosaic, report cards, photo grid…
  content/                ALL site text and numbers, as typed data — edit these, not the pages
                          (media.ts lists every image with its alt text; campaigns.ts, movements.ts)
  assets/images/          photos, campaign posters and product screenshots from the DS reports,
                          resized and stripped of metadata; next/image serves AVIF/WebP
  lib/utils.ts            cn() class merger
docs/
  DESIGN-SYSTEM.md        tokens and the rules for bringing in components from other sources
  CONTENT-TODO.md         what still needs real values before launch
```

The `src/content` files are shaped so they can later move into a headless CMS (Sanity or Payload) without changing
the pages.

## Pages

| Route | What it does |
| --- | --- |
| `/` | Visual-first: hero with campaign posters, impact row, what we do (photo cards), campaign gallery, all 17 platforms as one journey, movements photo mosaic, featured case study, yearly reports, ways to partner |
| `/our-work` | The three strategic pillars in detail |
| `/impact` | Totals, year-by-year table (2022 – Sept 2026), case studies, "How we count" |
| `/impact/[slug]` | Five case studies, prerendered |
| `/for-churches` | Yotor (links to yotor.church) and training packages |
| `/gara-hub` | Official Gara Innovation Hub copy, with links to the bootcamp and #HACKADDIS sites |
| `/partner` | Four partner segments and the enquiry form (`/partner#church` etc. preselects a segment) |
| `/resources` | Directory of DS websites, apps and support, with crisis signposting |
| `/about` | Vision 2031, purpose, vision, mission, values, why digital, Ebenezer timeline |
| `/give` | One Give page with local (EasyGive) and international options |

## Quality bar

Checked on the first draft:
- Every page is static HTML; JavaScript runs only for the nav highlight, the mobile-menu close and the partner form.
- axe-core: no WCAG 2 A/AA violations on any page.
- No horizontal scrolling at 390 px wide.

Keep it that way: see the dependency rules in `docs/DESIGN-SYSTEM.md`.
