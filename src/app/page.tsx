import Link from "next/link";
import { ArrowRight } from "iconoir-react";
import { buttonVariants } from "@/components/ui/button";
import { Container } from "@/components/site/container";
import { Section } from "@/components/site/section";
import { ImpactNumbers } from "@/components/site/impact-numbers";
import { WhatWeDoHorizontal } from "@/components/site/what-we-do-horizontal";
import { CampaignCarousel } from "@/components/site/campaign-carousel";
import { MovementsSplit } from "@/components/site/movements-split";
import { PartnerLogos } from "@/components/site/partner-logos";
import { PartnershipShowcase } from "@/components/site/partnership-showcase";
import { partnerships } from "@/content/partnerships";
import { ReportShelf } from "@/components/site/report-shelf";
import { WaysToPartner } from "@/components/site/ways-to-partner";
import { CtaBand } from "@/components/site/cta-band";
import { HeroSlideshow } from "@/components/site/hero-slideshow";
import { HeroIntroStyle } from "@/components/site/hero-intro-style";
import { RevealText } from "@/components/site/reveal-text";
import { heroSlides } from "@/content/media";
import { statements } from "@/content/about";
import { Reveal } from "@/components/site/motion";
import { headlinePeriod, headlineStats } from "@/content/impact";

/**
 * Motion on scroll: sections with their own interaction rise in as one block (Reveal);
 * sections that already animate on entry are left as they are.
 *
 * Homepage — visual first. After the hero, partners see what we do through
 * pictures: our work, campaigns, platforms, movements, a case study and reports.
 * Copy is kept to a headline and a short line per section.
 */
/**
 * Optional: let the section after the hero fade in over the photo instead of a solid edge.
 * Off for now (Dec 2026); set to true to bring the fade back.
 */
const HERO_FADE_ON = false;

/** Long eased fade (many stops) from transparent to white, so there is no visible band. */
const HERO_BLEND =
  "linear-gradient( to bottom, rgb(255 255 255 / 0) 0, rgb(255 255 255 / 0.013) calc(var(--hero-fade) * 0.081), rgb(255 255 255 / 0.049) calc(var(--hero-fade) * 0.155), rgb(255 255 255 / 0.104) calc(var(--hero-fade) * 0.225), rgb(255 255 255 / 0.175) calc(var(--hero-fade) * 0.29), rgb(255 255 255 / 0.259) calc(var(--hero-fade) * 0.353), rgb(255 255 255 / 0.352) calc(var(--hero-fade) * 0.412), rgb(255 255 255 / 0.45) calc(var(--hero-fade) * 0.471), rgb(255 255 255 / 0.55) calc(var(--hero-fade) * 0.529), rgb(255 255 255 / 0.648) calc(var(--hero-fade) * 0.588), rgb(255 255 255 / 0.741) calc(var(--hero-fade) * 0.647), rgb(255 255 255 / 0.825) calc(var(--hero-fade) * 0.71), rgb(255 255 255 / 0.896) calc(var(--hero-fade) * 0.775), rgb(255 255 255 / 0.951) calc(var(--hero-fade) * 0.845), rgb(255 255 255 / 0.987) calc(var(--hero-fade) * 0.919), rgb(255 255 255) var(--hero-fade) )";

export default function HomePage() {
  return (
    // --hero-fade: how far the next section's fade reaches up over the hero photo
    <div style={{ "--hero-fade": HERO_FADE_ON ? "20rem" : "0rem" } as React.CSSProperties}>
      {/* Hero — full-screen photo slideshow, headline bottom-left */}
      <section className="sticky top-[-50svh] isolate z-0 -mt-[var(--header-h)] flex h-[calc(100svh+var(--hero-fade))] min-h-[36rem] items-end overflow-hidden bg-[#0a0a0a] text-white">
        <HeroIntroStyle />
        <HeroSlideshow slides={heroSlides()} />
        {/* Light tint behind the headline, fading out upward — the photo above stays clear */}
        <div
          aria-hidden
          className="hero-tint absolute inset-x-0 bottom-0 -z-10 h-[62%] bg-[#0a0a0a]/30 [mask-image:linear-gradient(to_top,black_45%,transparent)]"
        />
        {/* Light shade at the top so the navbar stays readable */}
        <div aria-hidden className="hero-tint absolute inset-x-0 top-0 -z-10 h-36 bg-gradient-to-b from-[#0a0a0a]/45 to-transparent" />
        {/* Headline with the buttons under it */}
        <Container className="w-full pb-[calc(var(--hero-fade)+3.5rem)] sm:pb-[calc(var(--hero-fade)+5rem)]">
          <div>
            <h1 className="text-5xl leading-[0.95] font-medium tracking-[-0.03em] [text-shadow:0_2px_24px_rgb(11_22_38/0.35)] sm:text-6xl lg:text-8xl">
              <span className="hero-line" style={{ "--i": 0 } as React.CSSProperties}>
                <span>Saturating Ethiopia.</span>
              </span>
              <span className="hero-line text-accent" style={{ "--i": 1 } as React.CSSProperties}>
                <span>Inspiring Africa.</span>
              </span>
            </h1>
            <div className="hero-rise mt-9 flex flex-wrap gap-3" style={{ "--i": 0 } as React.CSSProperties}>
              <Link href="/partner" className={buttonVariants({ variant: "accent", size: "xl", className: "rounded-md" })}>
                Partner with us
              </Link>
              <Link
                href="/impact"
                className={buttonVariants({
                  variant: "outline",
                  size: "xl",
                  className: "rounded-md border-0 bg-white/15 text-white backdrop-blur-md hover:bg-white/25",
                })}
              >
                See our impact
              </Link>
            </div>
          </div>
        </Container>
      </section>
      {/* Everything below the hero scrolls up over it; its top edge fades in so it blends with the photo */}
      <div
        id="after-hero"
        className="relative z-10 -mt-[var(--hero-fade)] bg-background"
        style={HERO_FADE_ON ? { backgroundColor: "transparent", backgroundImage: HERO_BLEND } : undefined}
      >

        {/* Our vision (the About page's Vision statement) and impact: slides up over the pinned hero */}
        <Container className="pt-[calc(var(--hero-fade)+4rem)] pb-20 sm:pt-[calc(var(--hero-fade)+6rem)] sm:pb-28">
          <p className="mb-6 text-sm font-semibold tracking-[0.14em] text-primary/80 uppercase sm:mb-8">Our vision</p>
          <RevealText
            className="max-w-5xl text-3xl leading-[1.12] font-normal tracking-[-0.02em] sm:text-4xl lg:text-[3.5rem]"
            text={statements.find((st) => st.label === "Vision")!.text}
          />
          <div className="mt-16 grid grid-cols-1 gap-8 lg:mt-24 lg:grid-cols-12 lg:gap-10">
            <p className="text-lg leading-snug font-medium text-primary sm:text-xl lg:col-span-3">
              Our reach from {headlinePeriod}, as counted in our five reports.
            </p>
            <div className="lg:col-span-9">
              <ImpactNumbers stats={headlineStats} />
              <Link
                href="/impact#how-we-count"
                className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline"
              >
                How we count <ArrowRight className="size-4" aria-hidden />
              </Link>
            </div>
          </div>
        </Container>

        {/* What we do (horizontal). The earlier version, "Pinned gallery" (WhatWeDo in
            components/site/what-we-do.tsx), is hidden but kept. To bring it back, import
            WhatWeDo from "@/components/site/what-we-do" and render <WhatWeDo /> here. */}
        <Reveal>
          <WhatWeDoHorizontal />
        </Reveal>

        {/* Campaigns: heading on the left, then a full-width carousel */}
        <section aria-labelledby="campaigns-title" className="overflow-hidden py-24 sm:py-36">
          <Reveal>
            <Container>
              <p className="text-sm font-semibold tracking-[0.14em] text-primary/80 uppercase">Campaigns</p>
              <h2
                id="campaigns-title"
                className="mt-4 max-w-3xl text-4xl leading-[1.02] font-medium tracking-[-0.03em] sm:text-6xl"
              >
                The gospel, where people scroll
              </h2>
              <p className="mt-5 max-w-xl text-muted-foreground sm:text-lg">
                Every Easter, Christmas and Ethiopian New Year we run campaigns with churches, artists and students.
              </p>
            </Container>
          </Reveal>
          <Reveal delay={150} className="mx-auto mt-14 max-w-[1920px] sm:mt-20">
            <CampaignCarousel />
          </Reveal>
        </section>

        {/* Movements: words scroll on the left, a coloured photo panel stays put on the right */}
        <MovementsSplit />

        {/* Church partnerships: photo background, text left, three cards bottom right; a card opens full size */}
        <PartnershipShowcase items={partnerships} />

        {/* Partnerships: the organisations we work with, as a strip of logos */}
        <PartnerLogos />

        {/* Reports as books: pull one out, click the cover to read the PDF */}
        <Reveal>
          <Section title="Read the full reports" intro="Every report on one shelf. Pull one out, then click its cover to open the PDF.">
            <ReportShelf />
          </Section>
        </Reveal>

        {/* Ways to partner: gold section, white cards travel in from the right */}
        <WaysToPartner />

        <CtaBand
          title="The harvest is plentiful but the workers are few."
          cite="Matthew 9:37–38"
          primary={{ label: "Partner with us", href: "/partner" }}
          secondary={{ label: "Give", href: "/give" }}
        />
      </div>
    </div>
  );
}
