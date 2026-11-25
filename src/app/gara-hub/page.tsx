import type { Metadata } from "next";
import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { PageHero } from "@/components/site/page-hero";
import { Section } from "@/components/site/section";
import { gara } from "@/content/gara";
import { site } from "@/content/site";
import { photos } from "@/content/media";
import { PhotoGrid } from "@/components/site/photo-grid";

export const metadata: Metadata = {
  title: "Gara Innovation Hub",
  description: gara.positioning,
};

export default function GaraHubPage() {
  return (
    <>
      <PageHero eyebrow={gara.name} title={gara.positioning} intro={gara.intro} image={photos.garaBootcamp2026}>
        <Link href="/partner#gara" className={buttonVariants()}>
          Partner with Gara
        </Link>
        <a href={site.links.bootcamp} className={buttonVariants({ variant: "outline" })}>
          Missional Bootcamp
        </a>
        <a href={site.links.hackaddis} className={buttonVariants({ variant: "outline" })}>
          #HACKADDIS
        </a>
      </PageHero>

      <Section title="What happens at Gara" intro={gara.offeringsIntro}>
        <ul className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          {gara.offerings.map((o, i) => (
            <li key={o.name} className="rounded-xl border bg-card p-7">
              <span className="text-sm font-semibold text-primary/70">0{i + 1}</span>
              <h3 className="mt-2 text-xl font-semibold">{o.name}</h3>
              <p className="mt-2 leading-relaxed text-muted-foreground">{o.text}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section tone="muted" title="Life at Gara">
        <PhotoGrid
          items={[
            { ...photos.gmis2025, caption: "GMIS meetup, 2025" },
            { ...photos.hackaddis2025, caption: "#HACKADDIS, 2025" },
            { ...photos.bootcampOpening2025, caption: "Missional Bootcamp opening day, 2025" },
            { ...photos.gmisPanel2025, caption: "GMIS developers panel, 2025" },
            { ...photos.bootcampClosing2026, caption: "Bootcamp Cohort 3 closing, 2026" },
            { ...photos.garaSign, caption: "Gara Innovation Hub, Addis Ababa" },
          ]}
        />
      </Section>

      <Section tone="primary" eyebrow={gara.partnerTitle} title="Invest in the next generation of digital leaders" intro={gara.partnerText}>
        <ul className="flex flex-wrap gap-3">
          {gara.partnerOptions.map((p) => (
            <li key={p} className="rounded-full border border-white/20 bg-white/5 px-4 py-2 text-[0.95rem]">
              {p}
            </li>
          ))}
        </ul>
        <Link href="/partner#gara" className={buttonVariants({ variant: "accent", size: "lg", className: "mt-10" })}>
          Partner with Gara
        </Link>
      </Section>
    </>
  );
}
