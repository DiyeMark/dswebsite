import type { Metadata } from "next";
import { pageMeta } from "@/lib/meta";
import { CtaBand } from "@/components/site/cta-band";
import { ChurchesBand, FindHelp, HardTimes, LearnBand, ResourcesHero } from "@/components/site/resources-sections";

export const metadata: Metadata = pageMeta("Resources", "Help for anyone exploring faith or going through a hard time, training and tools for churches, and our reports and case studies.");

/**
 * Resources, organised by need, not by department: the hero asks
 * "Which sounds like you?" and each answer jumps to its part of the page.
 * Anchors match the Resources menu: #share #walk #grow #find-help
 * #churches #learn.
 */
export default function ResourcesPage() {
  return (
    <>
      <ResourcesHero />
      <HardTimes />
      <FindHelp />
      <ChurchesBand />
      <LearnBand />
      <CtaBand
        title="Want to go deeper?"
        primary={{ label: "Partner with us", href: "/partner" }}
        secondary={{ label: "See all products", href: "/products" }}
      />
    </>
  );
}
