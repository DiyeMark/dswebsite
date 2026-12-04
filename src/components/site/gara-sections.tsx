"use client";

import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "iconoir-react";
import { gara, garaFacts } from "@/content/gara";
import { photos, type Media } from "@/content/media";
import { site } from "@/content/site";
import { Container } from "./container";
import { PhotoRow } from "./photo-row";
import { CountUp, EASE_OUT, MaskWords, Rise, useInView } from "./motion";
import { cn } from "@/lib/utils";

function Eyebrow({ children, className }: { children: React.ReactNode; className?: string }) {
  return <p className={cn("text-sm font-semibold tracking-[0.14em] text-primary/80 uppercase", className)}>{children}</p>;
}

/* Figures: one band of four joined cells, numbers count up in brand blue */
export function GaraFigures() {
  const [ref, shown] = useInView<HTMLDListElement>();
  return (
    <dl ref={ref} className="grid grid-cols-1 overflow-hidden rounded-md bg-muted sm:grid-cols-2 lg:grid-cols-4">
      {garaFacts.figures.map((f, i) => (
        <div
          key={f.label}
          className={cn(
            "flex flex-col-reverse justify-end p-7 sm:p-8",
            i > 0 && "border-t border-foreground/10 sm:border-t-0",
            i % 2 === 1 && "sm:border-l",
            i >= 2 && "sm:border-t lg:border-t-0",
            i === 2 && "lg:border-l",
          )}
        >
          <dt className="mt-3 text-[0.95rem] leading-snug text-muted-foreground">{f.label}</dt>
          <dd className="text-5xl leading-none font-semibold tracking-[-0.03em] text-primary tabular-nums xl:text-6xl">
            <CountUp value={f.value} run={shown} delay={i * 120} />
          </dd>
        </div>
      ))}
    </dl>
  );
}

/* What happens at Gara: the four official offerings as photo/words rows */
const offeringPhotos: Media[] = [photos.garaSign, photos.gmis2025, photos.hackaddis2025, photos.bootcampOpening2025];
const offeringLinks: ({ label: string; href: string } | null)[] = [
  null,
  null,
  { label: "Visit #HACKADDIS", href: site.links.hackaddis },
  { label: "Visit the Missional Bootcamp", href: site.links.bootcamp },
];

export function GaraOfferings() {
  return (
    <section aria-labelledby="offerings-title" className="py-24 sm:py-32">
      <Container>
        <Eyebrow>What happens at Gara</Eyebrow>
        <h2 id="offerings-title" className="mt-4 max-w-3xl text-4xl leading-[1.02] font-medium sm:text-6xl">
          Four ways in
        </h2>
        <p className="mt-5 max-w-xl text-muted-foreground sm:text-lg">{gara.offeringsIntro}</p>
        <div className="mt-14 flex flex-col gap-16 sm:mt-20 sm:gap-24">
          {gara.offerings.map((o, i) => {
            const link = offeringLinks[i];
            return (
              <PhotoRow key={o.name} index={i} title={o.name} text={o.text} photo={offeringPhotos[i]} flip={i % 2 === 1}>
                {link && (
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-6 inline-flex items-center gap-1.5 font-medium text-primary hover:underline"
                  >
                    {link.label} <ArrowUpRight className="size-4" aria-hidden />
                  </a>
                )}
              </PhotoRow>
            );
          })}
        </div>
      </Container>
    </section>
  );
}

/* A participant's words, large on navy */
export function GaraQuote() {
  const [ref, shown] = useInView<HTMLQuoteElement>();
  return (
    <section aria-label="From a participant" className="pattern-navy bg-primary py-24 text-primary-foreground sm:py-36">
      <Container>
        <figure>
          <span aria-hidden className="block text-[8rem] leading-[0.6] font-medium text-accent">“</span>
          <blockquote ref={ref} className="mt-6 max-w-5xl text-3xl leading-[1.12] font-medium tracking-[-0.03em] sm:text-5xl lg:text-6xl">
            <MaskWords text={garaFacts.quote.text} show={shown} step={45} />
          </blockquote>
          <Rise show={shown} delay={900}>
            <figcaption className="mt-8 text-sm font-semibold tracking-[0.14em] text-accent uppercase">{garaFacts.quote.who}</figcaption>
          </Rise>
        </figure>
      </Container>
    </section>
  );
}

/* Partner with Gara: a gold band of joined white cards that travel in from the right */
export function GaraPartner() {
  const [ref, shown] = useInView<HTMLUListElement>("0px 0px -10% 0px");
  return (
    <section aria-labelledby="gara-partner-title" className="pattern-gold overflow-hidden bg-accent py-24 text-foreground sm:py-32">
      <Container>
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm font-semibold tracking-[0.14em] uppercase">{gara.partnerTitle}</p>
            <h2 id="gara-partner-title" className="mt-4 max-w-3xl text-4xl leading-[1.02] font-medium sm:text-6xl">
              Invest in the next generation of digital leaders
            </h2>
          </div>
          <p className="max-w-md text-lg leading-relaxed text-foreground/80">{gara.partnerText}</p>
        </div>

        <ul ref={ref} className="mt-12 grid grid-cols-1 overflow-hidden rounded-md sm:mt-16 sm:grid-cols-2 lg:grid-cols-5">
          {gara.partnerOptions.map((p, i) => (
            <li
              key={p}
              className={cn(
                "flex min-h-44 flex-col justify-between bg-white p-7 sm:min-h-56",
                i > 0 && "border-t border-foreground/10 lg:border-t-0 lg:border-l",
                i % 2 === 1 && "sm:border-l",
                i === 1 && "sm:border-t-0",
              )}
              style={{
                transform: shown ? "none" : "translateX(100vw)",
                transition: `transform 1300ms ${EASE_OUT} ${i * 100}ms`,
              }}
            >
              <span className="text-sm font-semibold text-foreground/55 tabular-nums">0{i + 1}</span>
              <span className="mt-8 text-2xl leading-tight font-semibold">{p}</span>
            </li>
          ))}
        </ul>

        <Link
          href="/partner#gara"
          className="mt-10 inline-flex h-12 items-center gap-2 rounded-full bg-primary px-6 font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
        >
          Partner with Gara <ArrowRight className="size-4" aria-hidden />
        </Link>
      </Container>
    </section>
  );
}
