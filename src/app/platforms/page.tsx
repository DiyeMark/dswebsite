import type { Metadata } from "next";
import { pageMeta } from "@/lib/meta";
import { CtaBand } from "@/components/site/cta-band";
import { Platforms } from "@/components/site/platforms";

export const metadata: Metadata = pageMeta("Our Platforms", "One journey, from a first question about God to a growing faith: the Digital Strategies Ethiopia platforms, step by step.");

/**
 * Our platforms: the journey (heading and steps stay in view, the platforms
 * scroll past), moved here from the homepage in Dec 2026 to keep it short.
 */
export default function PlatformsPage() {
  return (
    <>
      <Platforms page />
      <CtaBand
        title="Build the next one with us"
        primary={{ label: "Partner with us", href: "/partner" }}
        secondary={{ label: "See all products", href: "/products" }}
      />
    </>
  );
}
