# Content still needed before launch

Content comes from the DS reports 2022 – Sept 2026, the Gara content doc and the DS 2030 / Vision 2031 deck.
Search the code for `TODO` to find each placeholder.

## Values to fill in (`src/content/site.ts`, `products.ts`)
- [ ] Partnerships email address (footer and form fallback)
- [ ] EasyGive link (local giving) and the international giving route
- [ ] DS Telegram channel link
- [ ] Links for Tesfa, Gemenaye, The Mentor Ministry, Melhik, Hulentenawi, the event management system and Turumba
- [ ] Gemenaye's direct contact and crisis referral details for the resources page

## Brand
- [ ] Official DS logo (SVG) to replace the placeholder wordmark in `src/components/site/logo.tsx` and `src/app/icon.svg`
- [ ] Brand colours and fonts to replace the starter tokens in `src/app/globals.css`
- [ ] Final hero tagline, checked against the five-year strategic plan

## Reports
- [ ] PDF (or page) link for each yearly report — the report cards on the homepage link to /impact until these exist (`src/content/movements.ts`)

## Facts to confirm
- [ ] Founding year for the About timeline: the deck says 2008, the reports say 2010 (2010 is used)
- [ ] 2026 "Connected" figure (48,553 in Jan–Jun) — left out of all totals until confirmed
- [ ] Misikr Negn campaign dates (52 days vs 7–16 June 2023)

## Approvals (safety and consent)
- [ ] Partner approval for each case study, and quotes where available
- [ ] Evangelical Church Fellowship of Harar: happy to be named?
- [ ] Meskerem Getu: consent to name and image (Ya Mesih)
- [ ] Partner logos — only with written permission (none shown yet)
- [ ] Photos: all 30 images in `src/assets/images` come from the DS reports. Confirm consent for every photo where a face can be recognised (event photos in `photos/`), and swap any that can't be cleared. `src/content/media.ts` lists each one with its alt text
- [ ] Campaign posters: confirm DS owns or may reuse each poster (Tesfa, Ya Mesih, Misikr Negn, campus campaigns)
- [ ] Never publish religious-background statistics or anything that could identify a new believer
