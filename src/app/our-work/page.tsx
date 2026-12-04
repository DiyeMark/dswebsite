import type { Metadata } from "next";
import { pageMeta } from "@/lib/meta";
import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { CtaBand } from "@/components/site/cta-band";
import { PhotoHero } from "@/components/site/photo-hero";
import { Funnel, PillarIndex, PillarSections } from "@/components/site/our-work-sections";
import { photos } from "@/content/media";

export const metadata: Metadata = pageMeta("Our Work", "Content, Community and Innovation: how Digital Strategies Ethiopia makes disciples through digital strategies.");

/**
 * Our Work: photo hero, jump links to the three pillars, the pathway as a
 * funnel of real numbers, then one section per pillar (huge name rising from
 * its mask, one counted figure, three photo cards). Anchors #content,
 * #community and #innovation are used across the site.
 */
export default function OurWorkPage() {
  return (
    <>
      <PhotoHero
        eyebrow="Our work"
        lines={["Content. Community.", "Innovation."]}
        intro="Three ways we make disciples in the digital age."
        photo={photos.hackaddis2025}
      >
        <Link href="/impact" className={buttonVariants({ variant: "accent", size: "xl" })}>
          See our impact
        </Link>
      </PhotoHero>

      <PillarIndex />
      <Funnel />
      <PillarSections />

      <CtaBand
        title="Build this with us"
        primary={{ label: "Partner with us", href: "/partner" }}
        secondary={{ label: "For churches", href: "/for-churches" }}
      />
    </>
  );
}
