import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { Container } from "@/components/site/container";
import { Section } from "@/components/site/section";
import { StatRow } from "@/components/site/stat-row";
import { PillarCards } from "@/components/site/pillar-cards";
import { Pathway } from "@/components/site/pathway";
import { CaseStudyCard } from "@/components/site/case-study-card";
import { AudienceCards } from "@/components/site/audience-cards";
import { CtaBand } from "@/components/site/cta-band";
import { HeroVisual } from "@/components/site/hero-visual";
import { headlinePeriod, headlineStats } from "@/content/impact";
import { caseStudies } from "@/content/case-studies";
import { gara } from "@/content/gara";
import { site } from "@/content/site";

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
      <Container className="pb-16 sm:pb-24">
        <StatRow stats={headlineStats} period={headlinePeriod} howWeCountHref="/impact#how-we-count" />
      </Container>

      {/* Pillars */}
      <Section
        tone="muted"
        eyebrow="What we do"
        title="Content. Community. Innovation."
        intro="Three strategic pillars, one aim: disciples who follow Jesus and make disciples, online and in their local church."
      >
        <PillarCards />
      </Section>

      {/* Pathway */}
      <Section
        eyebrow="How it works"
        title="From first click to a local church"
        intro="Every post, article and video is an opportunity for someone to encounter Jesus. We follow each response all the way to a mentor and a church."
      >
        <Pathway />
      </Section>

      {/* Featured case study */}
      <Section
        tone="muted"
        eyebrow="Case study"
        title="Built with the Church"
        intro="Our strongest results come when churches, artists and student teams lead the work with us."
      >
        <CaseStudyCard study={featured} featured />
        <Link
          href="/impact#case-studies"
          className="mt-8 inline-flex items-center gap-1.5 font-medium text-primary hover:underline"
        >
          All case studies <ArrowRight className="size-4" aria-hidden />
        </Link>
      </Section>

      {/* Ways to partner */}
      <Section
        tone="primary"
        eyebrow="Get involved"
        title="Ways to partner"
        intro="Whether you lead a ministry, a church, a team of builders or simply want to walk with someone — there is a place for you."
      >
        <AudienceCards />
      </Section>

      {/* Churches + Gara */}
      <Section>
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          <div className="flex flex-col rounded-xl border bg-card p-8 sm:p-10">
            <p className="text-sm font-semibold uppercase tracking-[0.14em] text-primary/80">For churches</p>
            <h2 className="mt-3 text-2xl font-semibold sm:text-3xl">Equip your church for the digital age</h2>
            <p className="mt-3 leading-relaxed text-muted-foreground">
              Training in Digital Mission, Digital Purity and Digital Parenting, and Yotor — church management
              already used by 289 churches.
            </p>
            <div className="mt-auto flex flex-wrap gap-3 pt-8">
              <Link href="/for-churches" className={buttonVariants()}>
                Equip your church
              </Link>
              <a href={site.links.yotor} className={buttonVariants({ variant: "outline" })}>
                Visit yotor.church
              </a>
            </div>
          </div>
          <div className="flex flex-col rounded-xl border bg-foreground p-8 text-background sm:p-10">
            <p className="text-sm font-semibold uppercase tracking-[0.14em] text-accent">{gara.name}</p>
            <h2 className="mt-3 text-2xl font-semibold sm:text-3xl">{gara.positioning}</h2>
            <p className="mt-3 leading-relaxed text-background/75">
              Coworking, GMIS meetups, #HACKADDIS and incubation and training programs for the next generation of
              digital leaders.
            </p>
            <div className="mt-auto flex flex-wrap gap-3 pt-8">
              <Link href="/gara-hub" className={buttonVariants({ variant: "accent" })}>
                Explore Gara
              </Link>
              <Link
                href="/partner#gara"
                className={buttonVariants({
                  variant: "outline",
                  className: "border-white/25 text-background hover:bg-white/10",
                })}
              >
                Sponsor or co-host
              </Link>
            </div>
          </div>
        </div>
      </Section>

      {/* End users */}
      <Section tone="muted" className="py-12 sm:py-16">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-2xl font-semibold">Looking for our apps and support?</h2>
            <p className="mt-2 text-muted-foreground">
              Gemenaye, Melhik, HabeshaStudent, Addishiwot and more — all in one place.
            </p>
          </div>
          <Link href="/resources" className={buttonVariants({ variant: "outline", size: "lg" })}>
            Find help & resources
          </Link>
        </div>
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
