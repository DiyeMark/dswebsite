import Link from "next/link";
import { ArrowUpRight } from "iconoir-react";
import { buttonVariants } from "@/components/ui/button";
import { CampusMap } from "./campus-map";
import { CtaBand } from "./cta-band";
import { PhotoHero } from "./photo-hero";
import { ProgrammeCards, ProgrammeEditions, ProgrammeFeatures, ProgrammeFigures } from "./programme-sections";
import { programme, type Programme } from "@/content/programmes";

/**
 * One programme page under Our Work, in the site's rhythm: full-screen photo
 * hero, figures on white, cohorts or editions on navy, how it works as photo
 * rows, words or teams on gold, then the closing band.
 * Add the page's path to `isHome` in header-shell.tsx (it has a dark hero).
 */
export function ProgrammePage({ slug, site }: { slug: Programme["slug"]; site?: { label: string; href: string } }) {
  const p = programme(slug);
  return (
    <>
      <PhotoHero
        eyebrow={p.hero.eyebrow}
        lines={p.hero.lines}
        intro={p.hero.intro}
        photo={p.hero.photo}
        position={p.hero.position}
        // the campus page shows where the teams are, live, instead of a photo
        backdrop={
          slug === "campus-movement" ? (
            // big and to the right, running off the edge; the headline sits over its west
            <CampusMap className="absolute top-[calc(var(--header-h)+1rem)] left-[-4vw] w-[118vw] sm:left-auto sm:right-[-6vw] sm:w-[min(96vw,calc((100svh-18rem)*1.29))] lg:top-[calc(50%+var(--header-h)/2)] lg:right-[-4vw] lg:w-[min(66vw,calc(88svh*1.29))] lg:-translate-y-1/2" />
          ) : undefined
        }
      >
        {/* the campus hero is the map alone, with no button */}
        {slug !== "campus-movement" && (
          <Link href={p.cta.primary.href} className={buttonVariants({ variant: "accent", size: "xl" })}>
            {p.cta.primary.label}
          </Link>
        )}
        {site && (
          <a
            href={site.href}
            target="_blank"
            rel="noreferrer"
            className={buttonVariants({
              variant: "outline",
              size: "xl",
              className: "gap-1.5 border-0 bg-white/15 text-white backdrop-blur-md hover:bg-white/25",
            })}
          >
            {site.label} <ArrowUpRight className="size-4" aria-hidden />
          </a>
        )}
      </PhotoHero>

      <ProgrammeFigures figures={p.figures} />
      <ProgrammeEditions editions={p.editions} />
      <ProgrammeFeatures features={p.features} />
      <ProgrammeCards cards={p.cards} />

      <CtaBand title={p.cta.title} primary={p.cta.primary} secondary={p.cta.secondary} />
    </>
  );
}
