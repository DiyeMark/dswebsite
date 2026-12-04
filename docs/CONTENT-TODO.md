# Before launch

Everything here needs DS's input. Search the code for `TODO` to find each placeholder.
Content comes from the DS reports (2022 to September 2026), the Gara content doc and the DS 2030 / Vision 2031 deck.

## Links and contact details (`src/content/site.ts`, `products.ts`)
- [ ] Partnerships email and office phone (footer, contact)
- [ ] EasyGive link (local giving): the Give page shows "Coming soon" until set
- [ ] International giving route: same
- [ ] DS Telegram channel link
- [ ] Web links for Gemenaye, The Mentor Ministry, Hulentenawi and the event management system (done: Turumba www.turumba.net; Tesfa t.me/tesfa_gcme and Melhik t.me/melhikpodcast on Telegram)
- [ ] Gemenaye's direct contact and crisis referral details (Resources, "You are not alone")

## Files and pictures
- [ ] Report PDFs: put each in `public/reports/` and set its `pdf` in `src/content/movements.ts` (the shelf shows "PDF coming soon" until then)
- [ ] A photo from the Full Gospel Church campaign (a training photo stands in now)
- [ ] A larger Misikr Negn poster (current one is 414 × 414)
- [ ] A sharper Evangelical Church Fellowship of Harar logo (current one is 74 × 74)
- [ ] Antsokia movement logo (shows initials now)
- [ ] Screenshots of EasyGive, AI Persona and the event tool (tool strip shows icons now)

## Facts to confirm
- [ ] Founding year: the deck says 2008, the reports say 2010 (2010 is used on About)
- [ ] 2026 "Connected" figure (48,553 in January to June): left out of all totals until confirmed
- [ ] Misikr Negn dates (the report gives both 52 days and 7 to 16 June 2023)
- [ ] "Jesus Loves Everyone" as the English name of the Full Gospel campaign (#ኢየሱስ ሰውን ሁሉ ይወዳል)
- [ ] 26.5M "Engaged" total on Our Work (the sum of yearly interactions, 2022 to September 2026)
- [ ] Wording written for the site, not from the reports: the four Partner options ("For … / what you would do"), Movements descriptions, closing-band titles

## Approvals (safety and consent)
- [ ] Church logos are shown in the partnership section: written permission from Ethiopian Full Gospel Church, Kale Hiwot Church (also used for Kolfe Kale Hiwot) and the Evangelical Church Fellowship of Harar
- [ ] Evangelical Church Fellowship of Harar: happy to be named?
- [ ] Each case study partner approves their story (and a quote where possible)
- [ ] Meskerem Getu: consent to her name and image (Ya Mesih)
- [ ] Photos: consent for every photo where a face can be recognised (`src/content/media.ts` lists each one)
- [ ] Campaign posters: DS owns or may reuse each one (Tesfa, Ya Mesih, Misikr Negn, campus campaigns)
- [ ] Never publish religious-background statistics or anything that could identify a new believer

## Done
- Every page redesigned in one system (see `docs/DESIGN-SYSTEM.md`)
- Accessibility: no WCAG A/AA issues on any page; every link and anchor resolves
- Every page has its own title, description and link preview (`src/lib/meta.ts`, `src/app/opengraph-image.jpg`)
- Sitemap lists all 16 pages; robots allows everything but the form API
- Checked on phone (390px), tablet (768px) and laptop (1280px): no page scrolls sideways
