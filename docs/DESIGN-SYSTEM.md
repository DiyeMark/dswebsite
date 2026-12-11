# DS website design system

How dsethiopia.org looks and moves. Use these patterns before inventing new ones.
Tokens live in `src/app/globals.css` (exposed to Tailwind through `@theme`);
shared motion lives in `src/components/site/motion.tsx`.

## Foundations

| Token | Value | Use |
| --- | --- | --- |
| `--background` | `#ffffff` | Page background |
| `--muted` | `#f4f4f4` | Quiet bands and cards (no cream) |
| `--foreground` | `#0e1a2b` | Body text and titles |
| `--muted-foreground` | `#4f5868` | Secondary text |
| `--primary` | `#12355b` | Brand blue: links, navy bands, primary buttons |
| `--accent` | `#e3a92b` | Brand gold: fills, big numbers on navy, the second line of a hero |
| `--warm` / `--success` | `#a8461f` / `#2f6b4f` | Extra panel colours (Movements, journey steps) |
| Font | Google Sans Variable | One family for English and Amharic |
| Icons | Iconoir | No second icon set |

- **Side margins:** 80px on wide screens (`Container`: `px-5 sm:px-10 lg:px-20`).
- **Corners:** 6px on every card, panel and photo (`rounded-md` … `rounded-3xl` all resolve to 6px), drawn as a smooth squircle where the browser supports `corner-shape`. Buttons and pills are fully round, except in the header and the home hero, where buttons have 6px corners to match the menu bar. The campaign carousel keeps its own large radius.
- **Line patterns:** every full band in a brand colour carries that colour's line pattern (`globals.css`, tiles in `public/patterns`): navy `pattern-navy` (flow, 01), gold `pattern-gold` (diagonal, 04), terracotta `pattern-terracotta` (swirl, 05), green `pattern-green` (wave, 10). White strokes on a layer behind the content  (25%, soft light: `--pattern-opacity`, `--pattern-blend`), at a fixed small scale (each copy of the art 960px wide), tiled mirrored so there are no seams. One pattern per colour, never mixed; not on small tiles, buttons or photo sections. Panels whose colour changes (Movements) use `.pattern-layer` with `--pattern: var(--pattern-<colour>)`, one layer per colour, crossfading with the colour. `fan.webp` is spare.
- **Shadows:** none on cards. Separate things with thin lines (`border-foreground/10`) or by joining them into one band.
- **Copy:** no long dashes (—) in site text; plain words; numbers only from the reports.
- **Low effort for the visitor:** one decision at a time, nothing chosen for them, required fields first and optional ones last.
- **Less text:** a hero is a two-line title plus at most one short line. A card is a short title plus one sentence (about ten words). Closing bands are a title (or verse) and buttons, no paragraph. If something needs more words, it belongs on its own page.
- **Pages for acting** (Partner, Give) have no full-screen photo hero, but are never plain: a two-line title beside a small, playful visual (photo prints that drop in and lean toward the pointer, a gold sticker), then the action straight away, with photos inside the action too.

## Type

| Role | Classes |
| --- | --- |
| Eyebrow (section label) | `text-sm font-semibold uppercase tracking-[0.14em] text-primary/80` (gold on navy) |
| Section title | `text-4xl sm:text-6xl font-medium leading-[1.02]` |
| Page hero title | `text-5xl sm:text-6xl lg:text-8xl font-medium leading-[0.95–0.98]`, second line gold |
| Card title | `text-2xl sm:text-3xl font-semibold` |
| Big statement | `RevealText`, `text-3xl sm:text-4xl lg:text-[3.5rem]` |
| Big figure | `text-4xl sm:text-5xl xl:text-6xl font-semibold tabular-nums` |

Every `h1`–`h4` gets `letter-spacing: -0.03em` from the base layer; uppercase labels set their own wide tracking.
Only one big title on screen at a time: when a section has several big items, its own heading becomes a small line above the first item that scrolls away with it (see Movements). Never pin it: the items' titles would slide under it.

## Header and menus

| Piece | How it works | Where |
| --- | --- | --- |
| Floating header | Sticky, no background of its own: logo left (below the hero it hides while scrolling down and returns on the way up), the menu centred in a 56px glass bar with 6px corners, Give and "Partner with us" (same height, 6px corners) right. No drop shadow | `header.tsx`, `header-shell.tsx` |
| Header tones | Set as data attributes on `<header>`, children style with `group-data-[…]/header`. `overlay`: light style (white text, gold "Partner with us") over the hero photo, any dark section, or the dimmed page when a menu is open. `float`: firmer light frost (`#f4f4f4/85`) once scrolled over light content. `deep`: over dark sections the bar is tinted navy so its text also reads where it crosses something light. `logo-light`: the logo follows what is directly behind it, so split sections get the right logo | `header-shell.tsx` |
| Dark detection | As you scroll, the header reads the first solid background behind three points (logo, centre, buttons) through a 1px canvas, so any colour format works. A section can state its tone with `data-tone="dark"` or `"light"` | `header-shell.tsx` |
| Menu toggles | Products and Resources each have a small square plus that turns into a cross while open. Opens on hover or click (a click right after a hover-open keeps it open); closes on Escape, outside click or navigation | `mega-nav.tsx` |
| Menu card | A floating white card with 6px corners just under the bar, inside the 80px page margins, over a dimmed page. Laid out as a joined band: a grey intro cell (eyebrow, one line, a link), then columns split by thin lines. Products follows the journey with numbered colour markers (gold, terracotta, green, navy); rows are compact (36px logo or icon tile, name, one line, arrow on hover, grey on hover). Opening: the card drops (clip), column lines draw, rows rise from masks | `mega-nav.tsx`, `.mega-*` in `globals.css` |

## Motion

All motion shows its final state without JavaScript and respects `prefers-reduced-motion`.

| Piece | What it does | Where |
| --- | --- | --- |
| `useInView` | True once an element scrolls into view | `motion.tsx` |
| `Rise` | Lifts and fades content in, with a delay | `motion.tsx` |
| `MaskWords` | Title words rise one by one from behind a mask | `motion.tsx` |
| `CountUp` | Figures count up from zero, keeping `+`, `~`, commas and decimals (`9.1/10`) | `motion.tsx` |
| `RevealText` | Big statement, words unblur in sequence | `reveal-text.tsx` |
| Hero lines | Lines rise from masks after the site loader | `hero-intro-style.tsx` (home), `photo-hero.tsx` (inner pages) |
| Travel in | Cards enter from beyond the right edge, staggered | `ways-to-partner.tsx`, `partnership-showcase.tsx` |
| Clip reveal | A photo is uncovered from its outside edge (`clip-path: inset`) | `photo-row.tsx` |
| Wipe up | Next photo wipes up over the last, panel colour changes | `movements-split.tsx` |
| Sticky split | One half stays in view while the other scrolls; the middle of the screen decides what is active | Movements, About "Ebenezer" |
| Drift strip | Endless horizontal strip, drifts slowly, drag or swipe | `tool-strip.tsx` |
| Block reveal | `Reveal`: a whole section rises 48px and fades in once, after a short delay, as one piece. Used on sections with their own interaction (nothing inside moves separately) and on quiet heading blocks; sections that already animate on entry are left alone. Keep the site calm: not everything moves | `motion.tsx`, homepage |
| Year dial | A year over a ruler, driven by scroll: ticks fall away toward the edges like a wheel, each digit rolls through a fading window, one spring settles it and stops when still. Each milestone holds for a moment. Clicks as it counts (`lib/dial-sounds.ts`), with a Sound switch; silent until the visitor has clicked something | `year-dial.tsx` (from Bencho's MIT "Time scrubber") |

Easing: `EASE_OUT` `cubic-bezier(0.22, 1, 0.36, 1)` for things arriving; `EASE_IN_OUT` `cubic-bezier(0.65, 0, 0.35, 1)` for wipes and lines. Typical durations 700–1300ms, staggers 70–160ms.

## Section patterns

| Pattern | Component | Notes |
| --- | --- | --- |
| Full-screen photo hero | `PhotoHero` (About, Gara Hub); home has its own slideshow | Two-line title, second line gold; shades at the bottom, top and left; add the path to `isHome` in `header-shell.tsx`. Home: the headline with its buttons under it |
| Big statement + figures | Home, `/about` | `RevealText`, then `ImpactNumbers` |
| Joined card band | `WaysToPartner`, About `Statements` | One white band on gold or grey, cards split by lines, number `01` above a bold title |
| Navy band | About `VisionBand`, `CtaBand` | Huge gold number or verse, white text, gold eyebrow |
| Journey with pinned steps | `Platforms` | Sticky heading, step markers, progress line; equal-height cards |
| Centred carousel | `CampaignCarousel` | Endless loop, progress line, active card grows |
| Photo-led split | `MovementsSplit` | Words left, coloured photo panel right; big coloured figures |
| Photo/words rows | `PhotoRow` (About "Why digital", Gara offerings) | Alternate sides with `flip`; optional link under the words |
| Year dial timeline | About `Ebenezer` | Desktop: a pinned panel in two parts: the verse big and left-aligned on white (45%), the year dial on navy (55%) with the milestone it has reached under the year and the ruler below. Phones: the verse, then the milestones as a list on navy. Milestones oldest first |
| Background showcase | `PartnershipShowcase` | Photo section, three cards bottom right open to full size, glass panel |
| Tool strip | `ToolStrip` | Names above big cards, description on hover |
| Bookshelf | `ReportShelf` | Pull a report out, click the cover |
| Figures band | `GaraFigures` | Four joined cells on grey, blue numbers count up |
| Quote on navy | `GaraQuote` | Gold quote mark, words rise from masks, gold caption |
| Closing band | `CtaBand` | Verse or call to action over the hills, fading into the footer |
| Footer | `Footer` | Black, revealed behind the closing band. Logo; menus (Our work, Get involved, Connect, then Contact us: office linked to the map, then the office phone numbers); Partner with us (gold) with Give (outline) under it. Bottom row: © left, Back to top right. Normal capitals (first letter of each label), not all lowercase. Office and contact live in `site.contact` |
| Products hero | `ProductsHero` | Two-line title beside a journey map: a dashed route draws through three coloured stops, product logos pop in around them and float |
| Colour bands | `ProductGroupBand` | One full-width band per journey step (gold, terracotta, green, navy): huge number rising from a mask, sticky title left, joined white product cards right with a "Visit" pill |
| Doors hero | `ResourcesHero` | Two-line title beside "Which sounds like you?": coloured pill links, one per need, slide in and jump to their part of the page |
| Need rows | `FindHelp` | A coloured tile with the need as a question (uncovered from the left) beside joined rows of platforms: logo, name, tagline, round arrow |
| Joined halves on navy | `ChurchesBand` (Resources) | Navy band, gold eyebrow, masked title; one white band of two halves split by a line: photo uncovered from below, `01` above a bold title, one counted figure on the right, the names as pills (or tool logos), a round arrow |
| Programme page | `ProgrammePage` (Our Work: bootcamp, campus movement, hackathons) | Photo hero (the campus movement page has a white hero instead, with a big dotted map of Ethiopia running off the right edge behind the headline: `CampusMap`, campuses in `src/content/campuses.ts`, the map generated from Natural Earth into `src/content/ethiopia-map.ts`); four figures in one muted band; cohorts or editions on navy as joined white cells (gold tag, title, when, counted figure, pills); how it works as zig-zag photo rows; quotes or teams on gold as joined white cards; closing band. All content in `src/content/programmes.ts` |
| Hover list | `CaseStudyList` (Impact), `LearnBand` (Resources) | Big titles in rows with a key figure and a round arrow; on desktop the row's picture follows the pointer. Use this rather than a grid of picture cards |
| Funnel | `Funnel` (Our Work) | Four bars grow up from a baseline, each shorter than the last, with counted totals: seen, engaged, decided, followed up |
| Pillar section | `PillarSection` | The pillar name huge, rising from its mask; summary beside one counted figure; three photo cards uncovered from below. Third pillar on navy |
| Number hero | `ImpactHero` | Navy, faint photo behind, two-line title, then one enormous gold figure that counts up once the loader lifts |
| Measure chart | `YearByYear` | Pill tabs pick a measure; bars grow per year (part years in gold); the full table sits in a "Show every figure" disclosure |
| Hover list | `CaseStudyList` | Big titles with a key figure and round arrow; on desktop the story's photo follows the pointer |
| Measures band | `HowWeCount` (Impact) | Navy band with its pattern, masked title; one white band of five joined cells in the order things happen: an icon tile, the term, its plain meaning (no figures); a grey strip under it with the counting rule |
| Story page | `CaseStudyView` | White hero in three levels: (1) the campaign name very large with its local name; (2) a one-line summary beside the headline result counting up; (3) small facts: type, partner, date. Then the picture: full width when it is large and wide, otherwise shown whole (never stretched) in a grey band. Then the other results on navy, the challenge as a big statement, numbered steps, what's next, a large "Next story" link |
| Trainings band | `TrainingMenu` | Nine joined cells, hover turns navy, gold "Most requested" pill |
| Three steps | `TrainingSteps` | Numbered circles joined by lines that draw across |
| Product on navy | `YotorBand` | Masked title, gold counted figures, screenshot uncovered from the right, joined feature cells |
| Give | `/give` | Verse title with a gold underline that draws; three cards (what gifts carry) drop in and bob; two big coloured ways to give; a link not set yet reads "coming soon" |
| Partner hero | `PartnerHero` + `HarvestField` | Verse in two lines with a breathing gold underline on "few"; beside it the verse drawn: gold grains sway, a few navy workers, one pulsing open place labelled "You?" |
| Steps | `StepHead` in `PartnerForm` (old) | One step at a time: step 1 shows only the choices (nothing preselected); choosing folds it to one line with "Change" and opens step 2. Each choice says who it is for and what you would do |
| Custom dropdown | `Listbox` (`ui/listbox.tsx`) | Replaces native selects: starts empty with a placeholder, soft panel, check on the chosen option, full keyboard support |
| Choose-then-form | `PartnerForm` (old, kept at `/partner/old`) | Four cards in one band (hover turns navy); the thank-you check draws itself |
| Simple form | `PartnerSimpleForm` (`/partner`) | One grey card: name, email, phone, how they would like to partner (a list; `/partner#church` etc. picks it), Send; then a thank-you with their first name and a gold check that pops |
| Logo grid | `PartnerLogos` (homepage, "Partnerships") | Logos in colour on white, open grid with no lines or tiles; the section label above. 2 across on phones, 3 on tablets, 4 on desktop; last row centred. On hover four navy 90° corner marks close in around the logo and the name appears under it (always there for screen readers). Initials in a navy circle until a logo file arrives. Reveal on scroll: logos rise one after another. Partners and logos in `partnerOrgs` (src/content/partnerships.ts) |

## Bringing in outside components

1. Look before you add: read the files and dependencies first.
2. No heavy dependencies for small effects. CSS first, then a little JavaScript.
3. Copy, then adapt: tokens instead of hard-coded colours, fonts and radii; Iconoir icons.
4. Check keyboard use, focus states, contrast, mobile at 390px, reduced motion and the build size.

## Rules that keep the site fast

- Server components by default; `"use client"` only on the interactive piece.
- Real photos through `next/image` with `placeholder="blur"`; no images of text or numbers.
- No autoplay video.
