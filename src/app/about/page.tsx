import type { Metadata } from "next";
import { PageHero } from "@/components/site/page-hero";
import { Section } from "@/components/site/section";
import { CtaBand } from "@/components/site/cta-band";
import { ebenezer, extendedValues, statements, timeline, values, vision2031, whyDigital } from "@/content/about";
import { site } from "@/content/site";
import { photos } from "@/content/media";

export const metadata: Metadata = {
  title: "About",
  description: "Who we are: the Digital Strategies department of Great Commission Ministry Ethiopia.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About us"
        title="Behind every screen is a person"
        intro={`Every person has a story, and every story matters to God. ${site.name} is the digital department of ${site.parent}, a ministry of Cru serving in Ethiopia since 1980.`}
        image={photos.campusRetreat2023}
      />

      <Section eyebrow="Vision 2031" title={vision2031}>
        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {statements.map((s) => (
            <div key={s.label} className="rounded-xl border bg-card p-7">
              <h3 className="text-sm font-semibold uppercase tracking-[0.14em] text-primary/80">{s.label}</h3>
              <p className="mt-3 text-lg leading-relaxed">{s.text}</p>
            </div>
          ))}
        </div>
        <div className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2">
          <div>
            <h3 className="font-semibold">Our values</h3>
            <ul className="mt-3 flex flex-wrap gap-2">
              {values.map((v) => (
                <li key={v} className="rounded-full bg-primary px-4 py-1.5 text-sm font-medium text-primary-foreground">
                  {v}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="font-semibold">How we work</h3>
            <ul className="mt-3 flex flex-wrap gap-2">
              {extendedValues.map((v) => (
                <li key={v} className="rounded-full border px-4 py-1.5 text-sm font-medium">
                  {v}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <Section tone="muted" eyebrow="Why digital" title="A mission field and a battleground">
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {whyDigital.map((w) => (
            <div key={w.title} className="rounded-xl border bg-card p-7">
              <h3 className="text-xl font-semibold">{w.title}</h3>
              <p className="mt-3 leading-relaxed text-muted-foreground">{w.text}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section eyebrow="Ebenezer" title={`“${ebenezer.verse}”`} intro={ebenezer.reference}>
        <ol className="relative ml-2 border-l-2 border-border">
          {timeline.map((t) => (
            <li key={t.year} className="relative pb-8 pl-8 last:pb-0">
              <span className="absolute -left-[0.4375rem] top-1.5 size-3 rounded-full border-2 border-background bg-accent" aria-hidden />
              <p className="text-sm font-semibold text-primary">{t.year}</p>
              <p className="mt-1 max-w-2xl leading-relaxed text-muted-foreground">{t.text}</p>
            </li>
          ))}
        </ol>
      </Section>

      <CtaBand
        title="Join what God is doing"
        primary={{ label: "Partner with us", href: "/partner" }}
        secondary={{ label: "Give", href: "/give" }}
      />
    </>
  );
}
