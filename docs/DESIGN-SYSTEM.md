# DS design system — starter notes

## Tokens (proposal — replace with DS brand values)

All tokens are CSS variables in `src/app/globals.css` and are exposed to Tailwind via `@theme inline`.
Components must use tokens (`bg-primary`, `text-muted-foreground`, `rounded-xl`…), never raw hex values.

| Token | Value | Use |
| --- | --- | --- |
| `--background` | `#faf8f4` warm paper | Page background |
| `--foreground` | `#0e1a2b` ink navy | Body text |
| `--primary` | `#12355b` deep DS blue | Buttons, links, key headings |
| `--accent` | `#e3a92b` Ebenezer gold | Highlights, rules above numbers, CTA on dark bands (fills only, not body text) |
| `--secondary` | `#e9eef4` | Soft blue surfaces |
| `--muted` / `--muted-foreground` | `#f1ede5` / `#4f5868` | Quiet surfaces / secondary text |
| `--border` | `#e3ddd1` | Lines and card borders |
| `--success` | `#2f6b4f` | Positive states |
| `--radius` | `0.875rem` | Base corner radius |
| Font | Inter Variable, Noto Sans Ethiopic Variable | Ethiopic falls through automatically |

## Bringing in components from other sources (shadcn registries etc.)

1. **Look before you add.** Run `npx shadcn@latest view <item>` and read its files and dependencies.
2. **Say no to heavy dependencies** for small effects. One icon set (lucide), one animation approach (CSS first),
   no second UI library.
3. **Copy, then adapt:** replace hard-coded colours, fonts and radii with tokens; remove unused props and variants.
4. **Check it:** keyboard use, focus states, contrast, mobile at 390 px, and `npm run build` size.
5. **Name and document it** in our scheme, then publish it to our own registry (`@dsethiopia`, add it under
   `registries` in `components.json`) so every DS product installs the approved version.

## Rules that keep the site fast

- Server components by default; add `"use client"` only to the small interactive piece, never a whole page.
- No images for text or numbers; real photos only with consent, served through `next/image`.
- No autoplay video; use click-to-load.
- Watch the build output: a new dependency that grows every page's JavaScript needs a reason.
