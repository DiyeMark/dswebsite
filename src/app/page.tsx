import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { Container } from "@/components/site/container";
import { Section } from "@/components/site/section";
import { StatRow } from "@/components/site/stat-row";
import { PillarCards } from "@/components/site/pillar-cards";
import { CampaignGallery } from "@/components/site/campaign-gallery";
import { Platforms } from "@/components/site/platforms";
import { MovementsMosaic } from "@/components/site/movements-mosaic";
import { CaseStudyCard } from "@/components/site/case-study-card";
import { ReportCards } from "@/components/site/report-cards";
import { AudienceCards } from "@/components/site/audience-cards";
import { CtaBand } from "@/components/site/cta-band";
import { HeroVisual } from "@/components/site/hero-visual";
import { headlinePeriod, headlineStats } from "@/content/impact";
import { caseStudies } from "@/content/case-studies";

/**
 * Homepage — visual first. After the hero, partners see what we do through
 * pictures: our work, campaigns, platforms, movements, a case study and reports.
 * Copy is kept to a headline and a short line per section.
 */
export default function HomePage() {
  const featured = caseStudies[0];

  return (
    <>
      {/* Hero */}
      <section className="overflow-hidden">
        <Container className="grid grid-cols-1 items-center gap-12 pt-14 pb-12 sm:pt-20 lg:grid-cols-[1.15fr_1fr] lg:pb-20">
          <div>
            <p className="mb-5 inline-flex items-center gap-2 rounded-full border bg-card px-3 py-1 text-sm text-muted-foreground">
              <span className="size-1.5 rounded-full bg-accent" aria-hidden />
              Digital Strategies · Great Commission Ministry Ethiopia
            </p>
            <h1 className="text-5xl font-semibold leading-[1.04] sm:text-6xl lg:text-7xl">
              Saturating Ethiopia.
              <br />
              <span className="text-primary">Inspiring Africa.</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground sm:text-xl">
              We help fulfill the Great Commission through digital strategies — a hub of content, community and
              innovation that makes disciples for Christ.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link href="/partner" className={buttonVariants({ size: "lg" })}>
                Partner with us
              </Link>
              <Link href="/impact" className={buttonVariants({ variant: "outline", size: "lg" })}>
                See our impact
              </Link>
            </div>
          </div>
          <HeroVisual />
        </Container>
      </section>

      {/* Impact row */}
      <Container className="pb-16 sm:pb-20">
        <StatRow stats={headlineStats} period={headlinePeriod} howWeCountHref="/impact#how-we-count" />
      </Container>

      {/* What we do */}
      <Section tone="muted" eyebrow="What we do" title="Content. Community. Innovation.">
        <PillarCards />
      </Section>

      {/* Campaigns */}
      <Section
        eyebrow="Campaigns"
        title="The gospel, where people scroll"
        intro="Every Easter, Christmas and Ethiopian New Year we run campaigns with churches, artists and students."
      >
        <CampaignGallery />
      </Section>

      {/* Platforms */}
      <Section
        tone="muted"
        eyebrow="Our platforms"
        title="17 platforms, one journey"
        intro="From a first question about God to a church that runs on Yotor."
      >
        <Platforms />
      </Section>

      {/* Movements */}
      <Section eyebrow="Movements" title="People, not just platforms">
        <MovementsMosaic />
      </Section>

      {/* Featured case study */}
      <Section tone="muted" eyebrow="Case study" title="Built with the Church">
        <CaseStudyCard study={featured} featured />
        <Link
          href="/impact#case-studies"
          className="mt-8 inline-flex items-center gap-1.5 font-medium text-primary hover:underline"
        >
          All case studies <ArrowRight className="size-4" aria-hidden />
        </Link>
      </Section>

      {/* Reports */}
      <Section eyebrow="Reports" title="Our story, year by year">
        <ReportCards />
      </Section>

      {/* Ways to partner */}
      <Section tone="primary" eyebrow="Get involved" title="Ways to partner">
        <AudienceCards />
      </Section>

      <CtaBand
        title="If you want to go far, go together."
        text="Partner with Digital Strategies Ethiopia to reach the next generation with the gospel."
        primary={{ label: "Partner with us", href: "/partner" }}
        secondary={{ label: "Give", href: "/give" }}
      />
    </>
  );
}
