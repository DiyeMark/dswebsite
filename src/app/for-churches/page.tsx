import type { Metadata } from "next";
import { pageMeta } from "@/lib/meta";
import Link from "next/link";
import { ArrowUpRight } from "iconoir-react";
import { buttonVariants } from "@/components/ui/button";
import { CtaBand } from "@/components/site/cta-band";
import { PhotoHero } from "@/components/site/photo-hero";
import { TrainingMenu, TrainingSteps, YotorBand } from "@/components/site/church-sections";
import { site } from "@/content/site";
import { photos } from "@/content/media";

export const metadata: Metadata = pageMeta("For Churches", "Training packages and the Yotor church management system for Ethiopian churches and denominations.");

/**
 * For churches: photo hero, the nine trainings in one joined band, how a
 * training starts (three steps), then Yotor on navy. Anchors #training and
 * #yotor are used across the site.
 */
export default function ForChurchesPage() {
  return (
    <>
      <PhotoHero
        eyebrow="For churches"
        lines={["Equip your church", "for the digital age."]}
        intro="Training for your people, and Yotor to run your church."
        photo={photos.churchTraining}
      >
        <Link href="/partner#church" className={buttonVariants({ variant: "accent", size: "xl" })}>
          Request training
        </Link>
        <a
          href={site.links.yotor}
          target="_blank"
          rel="noreferrer"
          className={buttonVariants({
            variant: "outline",
            size: "xl",
            className: "gap-1.5 border-0 bg-white/15 text-white backdrop-blur-md hover:bg-white/25",
          })}
        >
          Try Yotor <ArrowUpRight className="size-4" aria-hidden />
        </a>
      </PhotoHero>

      <TrainingMenu />
      <TrainingSteps />
      <YotorBand />

      <CtaBand
        title="Bring training to your church"
        primary={{ label: "Request training", href: "/partner#church" }}
        secondary={{ label: "Try Yotor", href: site.links.yotor }}
      />
    </>
  );
}
