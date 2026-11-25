import type { Metadata } from "next";
import { PageHero } from "@/components/site/page-hero";
import { Section } from "@/components/site/section";
import { StatRow } from "@/components/site/stat-row";
import { CaseStudyCard } from "@/components/site/case-study-card";
import { CtaBand } from "@/components/site/cta-band";
import { headlinePeriod, headlineStats, howWeCount, yearlyMetrics, years } from "@/content/impact";
import { caseStudies } from "@/content/case-studies";
import { photos } from "@/content/media";

export const metadata: Metadata = {
  title: "Impact",
  description: "Four years of numbers, honestly counted, and the stories behind them.",
};

export default function ImpactPage() {
  return (
    <>
      <PageHero
        eyebrow="Impact"
        title="What God has done through digital mission"
        intro="Four years of numbers, honestly counted, and the partnerships behind them."
        image={photos.campusSummit2025}
      />

      <Section>
        <StatRow stats={headlineStats} period={headlinePeriod} />
      </Section>

      <Section
        tone="muted"
        eyebrow="Year by year"
        title="The numbers behind the totals"
        intro="2026 covers January to September."
      >
        <div className="overflow-x-auto rounded-xl border bg-card">
          <table className="w-full min-w-[42rem] text-left text-sm sm:text-[0.95rem]">
            <caption className="sr-only">Digital Strategies Ethiopia impact by year</caption>
            <thead>
              <tr className="border-b bg-muted/50">
                <th scope="col" className="px-5 py-4 font-semibold">
                  Measure
                </th>
                {years.map((y) => (
                  <th key={y} scope="col" className="px-5 py-4 text-right font-semibold">
                    {y}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {yearlyMetrics.map((row) => (
                <tr key={row.metric} className="border-b last:border-0">
                  <th scope="row" className="px-5 py-4 font-medium">
                    {row.metric}
                  </th>
                  {row.values.map((v, i) => (
                    <td key={years[i]} className="px-5 py-4 text-right tabular-nums text-muted-foreground">
                      {v ?? <span title={row.note}>—</span>}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      <Section id="case-studies" eyebrow="Case studies" title="Built with the Church">
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {caseStudies.map((c) => (
            <CaseStudyCard key={c.slug} study={c} />
          ))}
        </div>
      </Section>

      <Section id="how-we-count" tone="muted" eyebrow="How we count" title="What our numbers mean">
        <dl className="grid grid-cols-1 gap-x-10 gap-y-8 md:grid-cols-2">
          {howWeCount.map((h) => (
            <div key={h.term}>
              <dt className="font-semibold">{h.term}</dt>
              <dd className="mt-1.5 leading-relaxed text-muted-foreground">{h.definition}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-10 text-sm text-muted-foreground">
          Figures come from our annual and periodic reports. Unique people are not added across years, because the
          same person can be reached in more than one year.
        </p>
      </Section>

      <CtaBand
        title="Help us walk with every person who reaches out"
        text="Demand for mentoring now outpaces the mentors we have."
        primary={{ label: "Become a mentor", href: "/partner#mentor" }}
        secondary={{ label: "Partner with us", href: "/partner" }}
      />
    </>
  );
}
