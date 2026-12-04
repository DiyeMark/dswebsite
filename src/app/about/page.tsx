import type { Metadata } from "next";
import { pageMeta } from "@/lib/meta";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "iconoir-react";
import { Container } from "@/components/site/container";
import { CtaBand } from "@/components/site/cta-band";
import { PhotoHero } from "@/components/site/photo-hero";
import { RevealText } from "@/components/site/reveal-text";
import { ImpactNumbers } from "@/components/site/impact-numbers";
import { Ebenezer, Statements, Values, VisionBand, WhyDigital } from "@/components/site/about-sections";
import { headlinePeriod, headlineStats } from "@/content/impact";
import { photos } from "@/content/media";
import { site } from "@/content/site";
import gcmeMark from "@/assets/images/brand/gcme-mark-blue.png";

export const metadata: Metadata = pageMeta("About", "Who we are: the Digital Strategies department of Great Commission Ministry Ethiopia.");

/**
 * About. Built from the site's own patterns: a dark full-screen photo hero
 * with lines rising from masks, a big statement that reveals word by word,
 * a joined card band, a navy band, huge masked words, photo/words rows that
 * alternate sides, a sticky split timeline, the impact numbers, and the
 * closing band.
 */
export default function AboutPage() {
  return (
    <>
      {/* Hero: full-screen photo, headline bottom-left */}
      <PhotoHero
        eyebrow="About us"
        lines={["Behind every screen", "is a person"]}
        intro="Every person has a story, and every story matters to God."
        photo={photos.summitPrayer2025}
      />

      {/* Who we are: a big statement, then where we belong */}
      <Container className="py-24 sm:py-32">
        <RevealText
          className="max-w-5xl text-3xl leading-[1.12] font-normal tracking-[-0.02em] sm:text-4xl lg:text-[3.5rem]"
          text={`${site.name} is the digital department of ${site.parent}, a ministry of Cru serving in Ethiopia since 1980. We help the Church reach people where they already are: on their phones.`}
        />
        <div className="mt-14 flex flex-wrap items-center gap-x-8 gap-y-5 border-t border-foreground/10 pt-8">
          <span className="flex items-center gap-3">
            <span className="grid size-12 place-items-center rounded-full bg-muted p-2.5">
              <Image src={gcmeMark} alt="" className="h-full w-auto" sizes="28px" />
            </span>
            <span className="font-semibold">{site.parent}</span>
          </span>
          <span className="text-muted-foreground">A ministry of Cru</span>
          <span className="text-muted-foreground">In Ethiopia since 1980</span>
          <span className="text-muted-foreground">Digital Strategies since 2010</span>
        </div>
      </Container>

      <Statements />
      <VisionBand />
      <Values />
      <WhyDigital />
      <Ebenezer />

      {/* Reach so far */}
      <Container className="py-24 sm:py-32">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-3">
            <p className="text-sm font-semibold tracking-[0.14em] text-primary/80 uppercase">Our reach</p>
            <p className="mt-4 text-lg leading-snug font-medium text-primary sm:text-xl">{headlinePeriod}, as counted in our reports.</p>
          </div>
          <div className="lg:col-span-9">
            <ImpactNumbers stats={headlineStats} />
            <Link href="/impact" className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline">
              See our impact <ArrowRight className="size-4" aria-hidden />
            </Link>
          </div>
        </div>
      </Container>

      <CtaBand
        title="Join what God is doing"
        primary={{ label: "Partner with us", href: "/partner" }}
        secondary={{ label: "Give", href: "/give" }}
      />
    </>
  );
}
