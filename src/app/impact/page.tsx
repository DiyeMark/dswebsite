import type { Metadata } from "next";
import { pageMeta } from "@/lib/meta";
import { CtaBand } from "@/components/site/cta-band";
import { ReportShelf } from "@/components/site/report-shelf";
import { Section } from "@/components/site/section";
import { CaseStudyList, HowWeCount, ImpactHero, ImpactTotals, YearByYear } from "@/components/site/impact-sections";

export const metadata: Metadata = pageMeta("Impact", "Our numbers from 2022 to September 2026, honestly counted, and the partnerships behind them.");

/**
 * Impact: a navy hero where the biggest total counts up, the other totals,
 * an interactive year-by-year chart (with the full table one click away),
 * the case studies as a big list, the report shelf, and how we count.
 * Anchors #case-studies, #reports and #how-we-count are used across the site.
 */
export default function ImpactPage() {
  return (
    <>
      <ImpactHero />
      <ImpactTotals />
      <YearByYear />
      <CaseStudyList />
      <Section id="reports" title="Read the full reports" intro="Pull one out, then click its cover to open the PDF." className="scroll-mt-16">
        <ReportShelf />
      </Section>
      <HowWeCount />
      <CtaBand
        title="Help us walk with every person who reaches out"
        primary={{ label: "Become a mentor", href: "/partner#mentor" }}
        secondary={{ label: "Partner with us", href: "/partner" }}
      />
    </>
  );
}
