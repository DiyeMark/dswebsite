"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "iconoir-react";
import type { CaseStudy } from "@/content/case-studies";
import { photos, type Media } from "@/content/media";
import { Container } from "./container";
import { RevealText } from "./reveal-text";
import { CountUp, EASE_IN_OUT, EASE_OUT, MaskWords, Rise, useInView } from "./motion";
import { cn } from "@/lib/utils";

/** Stand-in pictures for stories without their own image yet. */
const FALLBACK: Record<string, Media> = {
  "full-gospel-church-city-outreach": photos.trainingSession,
  "hope-for-harar": photos.churchTraining,
};

/**
 * One case study, told in the site's patterns: a dark hero with the
 * campaign's picture, the results on navy (counting up), the challenge as a big statement, what we
 * did as numbered rows, what's next, and a large link to the next story.
 */
export function CaseStudyView({ study: s, next }: { study: CaseStudy; next: CaseStudy }) {
  const image = s.image ?? FALLBACK[s.slug];
  const [title, subtitle] = s.title.split(": ");
  return (
    <>
      <Hero study={s} title={title} subtitle={subtitle} image={image} />
      <Results study={s} />
      <Container className="py-24 sm:py-32">
        <p className="text-sm font-semibold tracking-[0.14em] text-primary/80 uppercase">The challenge</p>
        <RevealText
          className="mt-6 max-w-5xl text-3xl leading-[1.14] font-normal tracking-[-0.02em] sm:text-4xl lg:text-[3rem]"
          text={s.challenge}
        />
      </Container>
      <Approach study={s} />
      {s.next && <WhatsNext text={s.next} />}
      <NextStory next={next} />
    </>
  );
}

/**
 * Case study hero, on white, in three clear levels:
 *  1. the campaign name, very large, with its local name under it;
 *  2. one line of summary beside the headline result (big, counting up);
 *  3. small facts: type, partner, date.
 * Then the campaign's picture, full width, uncovered from below.
 */
function Hero({ study: s, title, subtitle, image }: { study: CaseStudy; title: string; subtitle?: string; image?: Media }) {
  const lead = s.results[0];
  const second = subtitle ? subtitle.charAt(0).toUpperCase() + subtitle.slice(1) : s.localName;
  return (
    <section>
      <style>{CSS}</style>
      <Container className="pt-8 sm:pt-12">
        <Link
          href="/impact#case-studies"
          className="cs-rise inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
          style={{ "--i": 0 } as React.CSSProperties}
        >
          <ArrowLeft className="size-4" aria-hidden /> All case studies
        </Link>

        {/* level 1 */}
        <h1 className="mt-10 text-[clamp(3.25rem,9vw,8.5rem)] leading-[0.92] font-medium tracking-[-0.045em] sm:mt-14">
          <span className="cs-line" style={{ "--i": 0 } as React.CSSProperties}>
            <span>{title}</span>
          </span>
        </h1>
        {second && (
          <p
            lang={s.localName && !subtitle ? "am" : undefined}
            className="cs-rise mt-4 text-2xl font-medium text-primary sm:text-4xl"
            style={{ "--i": 1 } as React.CSSProperties}
          >
            {second}
          </p>
        )}

        {/* level 2 */}
        <div className="cs-rise mt-12 grid grid-cols-1 gap-10 border-t border-foreground/10 pt-8 lg:grid-cols-12" style={{ "--i": 2 } as React.CSSProperties}>
          <p className="text-xl leading-relaxed text-foreground/80 sm:text-2xl lg:col-span-7">{s.summary}</p>
          <div className="lg:col-span-4 lg:col-start-9">
            <p className="text-6xl leading-none font-semibold tracking-[-0.03em] text-primary tabular-nums sm:text-7xl">
              <HeroCount value={lead.value} />
            </p>
            <p className="mt-2 text-lg text-muted-foreground">{lead.label}</p>
          </div>
        </div>

        {/* level 3 */}
        <dl className="cs-rise mt-10 flex flex-wrap gap-x-12 gap-y-4 text-sm" style={{ "--i": 3 } as React.CSSProperties}>
          {[
            { k: "Type", v: s.kicker.split(" · ")[0] },
            { k: "With", v: s.partners.join(", ") },
            { k: "When", v: s.period },
          ].map((f) => (
            <div key={f.k}>
              <dt className="font-semibold tracking-[0.14em] text-foreground/60 uppercase">{f.k}</dt>
              <dd className="mt-1.5 text-base font-medium">{f.v}</dd>
            </div>
          ))}
        </dl>
      </Container>

      {image && (
        <Container className="mt-12 sm:mt-16">
          {image.src.width >= 1200 && image.src.width > image.src.height ? (
            <div className="cs-photo relative aspect-[16/10] overflow-hidden rounded-md bg-muted sm:aspect-[21/9]">
              <Image src={image.src} alt={image.alt} fill priority sizes="100vw" placeholder="blur" className="cs-zoom object-cover" />
            </div>
          ) : (
            // posters and small pictures: shown whole and never stretched, standing in a grey band
            <div className="cs-photo flex justify-center rounded-md bg-muted px-6 py-10 sm:py-14">
              <div
                className="relative w-full overflow-hidden rounded-md"
                style={{ aspectRatio: `${image.src.width} / ${image.src.height}`, maxWidth: Math.min(image.src.width, 448) }}
              >
                <Image src={image.src} alt={image.alt} fill priority sizes="448px" placeholder="blur" className="cs-zoom object-cover" />
              </div>
            </div>
          )}
        </Container>
      )}
      <div className="h-16 sm:h-24" />
    </section>
  );
}

/** Counts the headline result up once the site loader has lifted. */
function HeroCount({ value }: { value: string }) {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    if (document.documentElement.hasAttribute("data-loaded")) return setReady(true);
    const go = () => setReady(true);
    window.addEventListener("site:loaded", go);
    return () => window.removeEventListener("site:loaded", go);
  }, []);
  return <CountUp value={value} run={ready} delay={700} />;
}

/** The rest of the results (the first one leads the hero). */
function Results({ study: s }: { study: CaseStudy }) {
  const [ref, shown] = useInView<HTMLDListElement>();
  const rest = s.results.slice(1);
  if (!rest.length) return null;
  return (
    <section aria-label="Results" className="pattern-navy bg-primary py-20 text-primary-foreground sm:py-24">
      <Container>
        <p className="text-sm font-semibold tracking-[0.14em] text-accent uppercase">More results</p>
        <dl ref={ref} className={cn("mt-10 grid grid-cols-1 gap-y-10 sm:grid-cols-2", rest.length > 2 ? "lg:grid-cols-3" : "lg:grid-cols-2")}>
          {rest.map((r, i) => (
            <div key={r.label} className="flex flex-col-reverse justify-end border-t border-white/15 pt-5 sm:pr-8">
              <dt className="mt-3 text-white/75">{r.label}</dt>
              <dd className="text-5xl leading-none font-semibold tracking-[-0.03em] text-accent tabular-nums xl:text-6xl">
                <CountUp value={r.value} run={shown} delay={i * 130} />
              </dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}

function Approach({ study: s }: { study: CaseStudy }) {
  const [ref, shown] = useInView<HTMLOListElement>();
  return (
    <section aria-labelledby="approach-title" className="bg-muted py-24 sm:py-32">
      <Container className="grid grid-cols-1 gap-10 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <p className="text-sm font-semibold tracking-[0.14em] text-primary/80 uppercase">What we did</p>
          <h2 id="approach-title" className="mt-4 text-4xl leading-[1.02] font-medium sm:text-5xl">
            Step by step
          </h2>
        </div>
        <ol ref={ref} className="lg:col-span-8">
          {s.approach.map((a, i) => (
            <li key={i}>
              <Rise show={shown} delay={i * 110} className="grid grid-cols-[3rem_1fr] gap-4 border-t border-foreground/10 py-7 sm:grid-cols-[4rem_1fr]">
                <span className="text-2xl font-semibold text-primary tabular-nums">0{i + 1}</span>
                <span className="text-lg leading-relaxed sm:text-xl">{a}</span>
              </Rise>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}

function WhatsNext({ text }: { text: string }) {
  const [ref, shown] = useInView<HTMLDivElement>();
  return (
    <Container className="py-24 sm:py-32">
      <div ref={ref} className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <p className="text-sm font-semibold tracking-[0.14em] text-primary/80 uppercase lg:col-span-4">What&apos;s next</p>
        <p className="text-3xl leading-[1.15] font-medium tracking-[-0.02em] sm:text-4xl lg:col-span-8">
          <MaskWords text={text} show={shown} step={30} />
        </p>
      </div>
    </Container>
  );
}

function NextStory({ next }: { next: CaseStudy }) {
  const image = next.image ?? FALLBACK[next.slug];
  const [ref, shown] = useInView<HTMLAnchorElement>();
  return (
    <Container className="pb-24 sm:pb-32">
      <Link
        ref={ref}
        href={`/impact/${next.slug}`}
        className="group grid grid-cols-1 items-center gap-6 overflow-hidden rounded-md bg-muted p-6 transition-colors duration-300 hover:bg-primary hover:text-primary-foreground sm:grid-cols-[12rem_1fr_auto] sm:gap-10 sm:p-8"
      >
        {image && (
          <span
            className="relative block aspect-[4/3] overflow-hidden rounded-md"
            style={{ clipPath: shown ? "inset(0 0 0 0 round 6px)" : "inset(0 100% 0 0 round 6px)", transition: `clip-path 900ms ${EASE_IN_OUT}` }}
          >
            <Image src={image.src} alt="" fill sizes="192px" className="object-cover transition-transform duration-700 group-hover:scale-110" style={{ transitionTimingFunction: EASE_OUT }} />
          </span>
        )}
        <span>
          <span className="block text-sm font-semibold tracking-[0.14em] text-primary/80 uppercase transition-colors group-hover:text-accent">Next story</span>
          <span className="mt-2 block text-3xl leading-tight font-semibold sm:text-5xl">{next.title.split(":")[0]}</span>
          <span className="mt-2 block text-muted-foreground transition-colors group-hover:text-white/75">{next.kicker}</span>
        </span>
        <span className="grid size-14 place-items-center rounded-full bg-primary text-primary-foreground transition-colors duration-300 group-hover:bg-accent group-hover:text-foreground">
          <ArrowRight className="size-6 transition-transform duration-300 group-hover:translate-x-0.5" aria-hidden />
        </span>
      </Link>
    </Container>
  );
}

const CSS = `
@keyframes cs-line { from { transform: translateY(110%); } to { transform: none; } }
@keyframes cs-rise { from { opacity: 0; transform: translateY(14px); } to { opacity: 1; transform: none; } }
@keyframes cs-photo { from { clip-path: inset(100% 0 0 0 round 6px); } to { clip-path: inset(0 0 0 0 round 6px); } }
@keyframes cs-zoom { from { transform: scale(1.15); } to { transform: none; } }
.cs-line { display: block; padding-bottom: 0.1em; margin-bottom: -0.1em; clip-path: inset(-0.6em -0.6em 0 -0.6em); }
.cs-line > span { display: block; }
@media (prefers-reduced-motion: no-preference) {
  html[data-loaded] .cs-line > span { animation: cs-line 1s cubic-bezier(0.22, 1, 0.36, 1) both; animation-delay: calc(0.15s + var(--i, 0) * 0.12s); }
  html[data-loaded] .cs-rise { animation: cs-rise 0.8s cubic-bezier(0.22, 1, 0.36, 1) both; animation-delay: calc(0.25s + var(--i, 0) * 0.2s); }
  html[data-loaded] .cs-photo { animation: cs-photo 1.1s cubic-bezier(0.65, 0, 0.35, 1) 0.2s both; }
  html[data-loaded] .cs-zoom { animation: cs-zoom 1.6s cubic-bezier(0.22, 1, 0.36, 1) 0.2s both; }
}
`;
