import type { Metadata } from "next";
import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { PageHero } from "@/components/site/page-hero";
import { Section } from "@/components/site/section";
import { CtaBand } from "@/components/site/cta-band";
import { pillars } from "@/content/work";
import { pillarStats } from "@/content/impact";
import { vision2031 } from "@/content/about";
import { photos, posters, screens } from "@/content/media";
import Image from "next/image";

const pillarImage = {
  content: posters.easter2026Finished,
  community: photos.campusSummit2026,
  innovation: screens.yotorSite,
} as const;

export const metadata: Metadata = {
  title: "Our Work",
  description: "Content, Community and Innovation: how Digital Strategies Ethiopia makes disciples through digital strategies.",
};

export default function OurWorkPage() {
  return (
    <>
      <PageHero eyebrow="Our work" title="Content. Community. Innovation." intro={vision2031} image={photos.summitPrayer2025}>
        <Link href="/impact" className={buttonVariants()}>
          See our impact
        </Link>
        <Link href="/partner" className={buttonVariants({ variant: "outline" })}>
          Partner with us
        </Link>
      </PageHero>

      {pillars.map((p, i) => {
        const stat = pillarStats[p.id];
        return (
          <Section key={p.id} id={p.id} tone={i % 2 === 1 ? "muted" : "default"}>
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.14em] text-primary/80">
                  Strategic pillar {i + 1}
                </p>
                <h2 className="mt-3 text-3xl font-semibold sm:text-4xl">{p.name}</h2>
                <p className="mt-4 text-lg leading-relaxed text-muted-foreground">{p.objective}</p>
                <div className="relative mt-8 aspect-[4/3] overflow-hidden rounded-xl bg-muted">
                  <Image src={pillarImage[p.id].src} alt={pillarImage[p.id].alt} fill sizes="(min-width: 1024px) 35vw, 100vw" placeholder="blur" className="object-cover" />
                </div>
                <div className="mt-8 border-t-2 border-accent pt-4">
                  <p className="text-4xl font-semibold tracking-tight">{stat.value}</p>
                  <p className="mt-1 text-muted-foreground">{stat.label}</p>
                </div>
              </div>
              <ul className="grid gap-4">
                {p.highlights.map((h) => (
                  <li key={h.title} className="rounded-xl border bg-card p-6">
                    <h3 className="text-lg font-semibold">{h.title}</h3>
                    <p className="mt-2 leading-relaxed text-muted-foreground">{h.text}</p>
                  </li>
                ))}
              </ul>
            </div>
          </Section>
        );
      })}

      <CtaBand
        title="Build this with us"
        text="We are looking for partners in discipleship systems, content, technology, and campus and youth movements."
        primary={{ label: "Partner with us", href: "/partner" }}
        secondary={{ label: "For churches", href: "/for-churches" }}
      />
    </>
  );
}
