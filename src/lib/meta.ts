import type { Metadata } from "next";
import { site } from "@/content/site";

/**
 * Title and description for a page, also used for its link preview
 * (WhatsApp, Telegram, Facebook, X). Without this, Next.js would give every
 * page the homepage's preview title, because metadata merges shallowly.
 * The preview picture comes from src/app/opengraph-image.jpg.
 */
/** The shared preview picture (src/app/opengraph-image.jpg), 1200 × 630. */
const IMAGE = { url: "/opengraph-image.jpg", width: 1200, height: 630, alt: "Digital Strategies Ethiopia: Saturating Ethiopia. Inspiring Africa." };

export function pageMeta(title: string, description: string): Metadata {
  const full = `${title} · ${site.shortName}`;
  return {
    title,
    description,
    openGraph: { type: "website", siteName: site.name, title: full, description, images: [IMAGE] },
    twitter: { card: "summary_large_image", title: full, description, images: [IMAGE.url] },
  };
}
