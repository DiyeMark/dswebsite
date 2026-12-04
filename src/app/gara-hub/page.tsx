import type { Metadata } from "next";
import { pageMeta } from "@/lib/meta";
import Link from "next/link";
import { ArrowUpRight } from "iconoir-react";
import { buttonVariants } from "@/components/ui/button";
import { Container } from "@/components/site/container";
import { CtaBand } from "@/components/site/cta-band";
import { PhotoHero } from "@/components/site/photo-hero";
import { RevealText } from "@/components/site/reveal-text";
import { GaraFigures, GaraOfferings, GaraPartner, GaraQuote } from "@/components/site/gara-sections";
import { gara, garaFacts } from "@/content/gara";
import { site } from "@/content/site";
import { photos } from "@/content/media";

export const metadata: Metadata = pageMeta("Gara Innovation Hub", gara.positioning);

/**
 * Gara Innovation Hub, in the site's patterns: photo hero, big statement with
 * figures, the four official offerings as photo/words rows, a participant's
 * words on navy, the gold partner band, and the closing band.
 * All Gara wording is the official copy (src/content/gara.ts).
 */
export default function GaraHubPage() {
  return (
    <>
      <PhotoHero
        eyebrow={gara.name}
        lines={["Innovation, discipleship", "and mission"]}
        intro={gara.positioning}
        photo={photos.garaBootcamp2026}
        position="center 40%"
      >
        <Link href="/partner#gara" className={buttonVariants({ variant: "accent", size: "xl" })}>
          Partner with Gara
        </Link>
        <a
          href={site.links.bootcamp}
          target="_blank"
          rel="noreferrer"
          className={buttonVariants({
            variant: "outline",
            size: "xl",
            className: "gap-1.5 border-0 bg-white/15 text-white backdrop-blur-md hover:bg-white/25",
          })}
        >
          Missional Bootcamp <ArrowUpRight className="size-4" aria-hidden />
        </a>
      </PhotoHero>

      {/* Who Gara is for, then the figures */}
      <Container className="py-24 sm:py-32">
        <RevealText
          className="max-w-5xl text-3xl leading-[1.12] font-normal tracking-[-0.02em] sm:text-4xl lg:text-[3.5rem]"
          text={gara.intro}
        />
        <p className="mt-10 text-muted-foreground">
          Open since {garaFacts.opened} in {garaFacts.city}.
        </p>
        <div className="mt-14 sm:mt-20">
          <GaraFigures />
        </div>
      </Container>

      <GaraOfferings />
      <GaraQuote />
      <GaraPartner />

      <CtaBand
        title="Build with us"
        primary={{ label: "Partner with Gara", href: "/partner#gara" }}
        secondary={{ label: "Give", href: "/give" }}
      />
    </>
  );
}
