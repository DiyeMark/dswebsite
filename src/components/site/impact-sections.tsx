"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChatLines, Eye, GraduationCap, Heart, UserLove } from "iconoir-react";
import { headlinePeriod, headlineStats, howWeCount, yearlyMetrics, years } from "@/content/impact";
import { caseStudies } from "@/content/case-studies";
import { photos, type Media } from "@/content/media";
import { Container } from "./container";
import { CountUp, EASE_OUT, MaskWords, Rise, useInView } from "./motion";
import { cn } from "@/lib/utils";

/* ------------------------------------------------------------------ */
/* Hero: navy, one enormous number that counts up                        */
/* ------------------------------------------------------------------ */

export function ImpactHero() {
  // count only once the site loader has lifted, so the number is seen climbing
  const [ready, setReady] = useState(false);
  useEffect(() => {
    if (document.documentElement.hasAttribute("data-loaded")) return setReady(true);
    const go = () => setReady(true);
    window.addEventListener("site:loaded", go);
    return () => window.removeEventListener("site:loaded", go);
  }, []);
  const big = headlineStats[0];
  return (
    <section className="relative isolate -mt-[var(--header-h)] overflow-hidden bg-primary text-primary-foreground">
      <style>{HERO_CSS}</style>
      {/* faint photo far behind, for warmth */}
      <div aria-hidden className="absolute inset-0 -z-10 opacity-[0.12] mix-blend-luminosity">
        <Image src={photos.campusSummit2025.src} alt="" fill priority sizes="100vw" className="object-cover" />
      </div>
      <Container className="flex min-h-svh flex-col justify-end pt-36 pb-14 sm:pb-20">
        <p className="im-rise text-sm font-semibold tracking-[0.14em] text-accent uppercase" style={{ "--i": 0 } as React.CSSProperties}>
          Impact
        </p>
        <h1 className="mt-5 text-4xl leading-[1.04] font-medium sm:text-5xl lg:text-6xl">
          <span className="im-line" style={{ "--i": 0 } as React.CSSProperties}>
            <span>What God has done</span>
          </span>
          <span className="im-line text-white/70" style={{ "--i": 1 } as React.CSSProperties}>
            <span>through digital mission.</span>
          </span>
        </h1>

        <div className="mt-14 border-t border-white/15 pt-8 sm:mt-20">
          <p className="text-[clamp(3.4rem,13vw,13rem)] leading-[0.85] font-medium tracking-[-0.05em] text-accent tabular-nums">
            <CountUp value={big.value} run={ready} delay={500} />
          </p>
          <p className="im-rise mt-5 text-lg text-white/80 sm:text-xl" style={{ "--i": 2 } as React.CSSProperties}>
            {big.label}, {headlinePeriod.replace("January", "Jan").replace("September", "Sep")}.
          </p>
        </div>
      </Container>
    </section>
  );
}

const HERO_CSS = `
@keyframes im-line { from { transform: translateY(110%); } to { transform: none; } }
@keyframes im-rise { from { opacity: 0; transform: translateY(14px); } to { opacity: 1; transform: none; } }
.im-line { display: block; padding-bottom: 0.1em; margin-bottom: -0.1em; clip-path: inset(-0.6em -0.6em 0 -0.6em); }
.im-line > span { display: block; }
@media (prefers-reduced-motion: no-preference) {
  html[data-loaded] .im-line > span { animation: im-line 1s cubic-bezier(0.22, 1, 0.36, 1) both; animation-delay: calc(0.2s + var(--i, 0) * 0.12s); }
  html[data-loaded] .im-rise { animation: im-rise 0.8s cubic-bezier(0.22, 1, 0.36, 1) both; animation-delay: calc(0.1s + var(--i, 0) * 0.5s); }
}
`;

/* ------------------------------------------------------------------ */
/* The other three totals: one joined band                              */
/* ------------------------------------------------------------------ */

export function ImpactTotals() {
  const [ref, shown] = useInView<HTMLDListElement>();
  const rest = headlineStats.slice(1);
  return (
    <Container className="py-20 sm:py-28">
      <dl ref={ref} className="grid grid-cols-1 overflow-hidden rounded-md bg-muted md:grid-cols-3">
        {rest.map((s, i) => (
          <div key={s.label} className={cn("flex flex-col-reverse justify-end p-8 sm:p-10", i > 0 && "border-t border-foreground/10 md:border-t-0 md:border-l")}>
            <dt className="mt-4 text-lg leading-snug text-muted-foreground">
              {s.label}
              {s.note && <span className="mt-2 block text-sm">{s.note}</span>}
            </dt>
            <dd className="text-5xl leading-none font-semibold tracking-[-0.03em] text-primary tabular-nums sm:text-6xl">
              <CountUp value={s.value} run={shown} delay={i * 150} />
            </dd>
          </div>
        ))}
      </dl>
    </Container>
  );
}

/* ------------------------------------------------------------------ */
/* Year by year: pick a measure, the bars grow; the table stays below    */
/* ------------------------------------------------------------------ */

const SHORT: Record<string, string> = {
  Impressions: "Impressions",
  Interactions: "Interactions",
  "Connected to a mentor": "Connected",
  "Indicated decisions": "Decisions",
  "Trained and equipped": "Trained",
};

const toNumber = (v: string | null) => (v ? Number(v.replace(/,/g, "")) : 0);
const compact = (n: number) =>
  n >= 1e6 ? `${(n / 1e6).toFixed(1).replace(/\.0$/, "")}M` : n >= 1e4 ? `${Math.round(n / 1e3)}K` : n.toLocaleString("en-US");

export function YearByYear() {
  const [metric, setMetric] = useState(3); // decisions first: the heart of the story
  const [ref, shown] = useInView<HTMLDivElement>();
  const row = yearlyMetrics[metric];
  const max = Math.max(...row.values.map(toNumber));

  return (
    <section aria-labelledby="years-title" className="bg-muted py-24 sm:py-32">
      <Container>
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-sm font-semibold tracking-[0.14em] text-primary/80 uppercase">Year by year</p>
            <h2 id="years-title" className="mt-4 text-4xl leading-[1.02] font-medium sm:text-6xl">
              The numbers behind the totals
            </h2>
          </div>
          {/* measure picker */}
          <div role="tablist" aria-label="Measure" className="flex flex-wrap gap-2">
            {yearlyMetrics.map((m, i) => (
              <button
                key={m.metric}
                role="tab"
                type="button"
                aria-selected={i === metric}
                aria-controls="years-chart"
                onClick={() => setMetric(i)}
                className={cn(
                  "h-10 rounded-full px-4 text-sm font-semibold transition-colors duration-300",
                  i === metric ? "bg-primary text-primary-foreground" : "bg-white text-foreground hover:bg-white/70",
                )}
              >
                {SHORT[m.metric] ?? m.metric}
              </button>
            ))}
          </div>
        </div>

        <div ref={ref} id="years-chart" role="tabpanel" aria-label={row.metric} className="mt-14 rounded-md bg-white p-6 sm:mt-16 sm:p-10">
          <ol className="grid h-72 grid-cols-5 items-end gap-3 sm:h-96 sm:gap-6">
            {years.map((y, i) => {
              const v = row.values[i];
              const n = toNumber(v);
              const partial = y.includes("Jan");
              return (
                <li key={y} className="flex h-full flex-col justify-end">
                  <span className="mb-3 text-center text-base font-semibold tabular-nums sm:text-2xl">
                    {v ? compact(n) : <span className="text-muted-foreground">n/a</span>}
                  </span>
                  <span
                    aria-hidden
                    className={cn("block w-full origin-bottom rounded-md", partial ? "bg-accent" : "bg-primary")}
                    style={{
                      height: v ? `${Math.max(4, (n / max) * 100)}%` : "4px",
                      transform: shown ? "none" : "scaleY(0)",
                      transition: `height 700ms ${EASE_OUT}, transform 1000ms ${EASE_OUT} ${i * 110}ms`,
                    }}
                  />
                </li>
              );
            })}
          </ol>
          <ol className="mt-4 grid grid-cols-5 gap-3 border-t border-foreground/10 pt-4 sm:gap-6">
            {years.map((y) => (
              <li key={y} className="text-center text-sm font-semibold tabular-nums">
                {y.replace(" (Jan–Sep)", "")}
                {y.includes("Jan") && <span className="block text-xs font-normal text-muted-foreground">Jan to Sep</span>}
              </li>
            ))}
          </ol>
          {row.note && <p className="mt-6 text-sm text-muted-foreground">{row.note}</p>}
        </div>

        {/* every figure, as a table */}
        <details className="group mt-6">
          <summary className="inline-flex cursor-pointer list-none items-center gap-2 font-semibold text-primary">
            <ArrowRight className="size-4 transition-transform duration-300 group-open:rotate-90" aria-hidden />
            Show every figure as a table
          </summary>
          <div className="mt-5 overflow-x-auto rounded-md bg-white">
            <table className="w-full min-w-[42rem] text-left text-sm sm:text-[0.95rem]">
              <caption className="sr-only">Digital Strategies Ethiopia impact by year</caption>
              <thead>
                <tr className="border-b border-foreground/10">
                  <th scope="col" className="px-5 py-4 font-semibold">Measure</th>
                  {years.map((y) => (
                    <th key={y} scope="col" className="px-5 py-4 text-right font-semibold">{y}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {yearlyMetrics.map((r) => (
                  <tr key={r.metric} className="border-b border-foreground/10 last:border-0">
                    <th scope="row" className="px-5 py-4 font-medium">{r.metric}</th>
                    {r.values.map((v, i) => (
                      <td key={years[i]} className="px-5 py-4 text-right text-muted-foreground tabular-nums">
                        {v ?? <span title={r.note}>n/a</span>}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </details>
      </Container>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Case studies: a big list; the photo follows the pointer on hover     */
/* ------------------------------------------------------------------ */

const FALLBACK: Record<string, Media> = {
  "full-gospel-church-city-outreach": photos.trainingSession,
  "hope-for-harar": photos.churchTraining,
};

export function CaseStudyList() {
  const [hover, setHover] = useState<number | null>(null);
  const preview = useRef<HTMLDivElement>(null);
  const list = useRef<HTMLOListElement>(null);
  const [ref, shown] = useInView<HTMLDivElement>();

  const onMove = (e: React.PointerEvent) => {
    const el = preview.current;
    const box = list.current?.getBoundingClientRect();
    if (!el || !box) return;
    el.style.transform = `translate(${e.clientX - box.left}px, ${e.clientY - box.top}px) translate(-50%, -50%)`;
  };

  return (
    <section id="case-studies" aria-labelledby="cases-title" className="scroll-mt-16 py-24 sm:py-32">
      <Container>
        <div ref={ref}>
          <p className="text-sm font-semibold tracking-[0.14em] text-primary/80 uppercase">Case studies</p>
          <h2 id="cases-title" className="mt-4 max-w-3xl text-4xl leading-[1.02] font-medium sm:text-6xl">
            <MaskWords text="Built with the Church" show={shown} />
          </h2>
        </div>

        <ol
          ref={list}
          className="relative mt-12 border-b border-foreground/10 sm:mt-16"
          onPointerMove={onMove}
          onPointerLeave={() => setHover(null)}
        >
          {/* the floating photo (wide screens with a mouse) */}
          <div
            ref={preview}
            aria-hidden
            className="pointer-events-none absolute top-0 left-0 z-10 hidden aspect-[4/3] w-72 overflow-hidden rounded-md transition-opacity duration-300 [@media(pointer:fine)]:lg:block"
            style={{ opacity: hover === null ? 0 : 1 }}
          >
            {caseStudies.map((c, i) => {
              const img = c.image ?? FALLBACK[c.slug];
              return img ? (
                <Image
                  key={c.slug}
                  src={img.src}
                  alt=""
                  fill
                  sizes="288px"
                  className="object-cover transition-[opacity,scale] duration-500"
                  style={{ opacity: hover === i ? 1 : 0, scale: hover === i ? "1" : "1.1" }}
                />
              ) : null;
            })}
          </div>

          {caseStudies.map((c, i) => (
            <li key={c.slug} onPointerEnter={() => setHover(i)} className="border-t border-foreground/10">
              <Rise show={shown} delay={150 + i * 90}>
                <Link
                  href={`/impact/${c.slug}`}
                  className="group grid grid-cols-[2.5rem_1fr_auto] items-center gap-4 py-7 transition-colors duration-300 sm:grid-cols-[4rem_1fr_auto] sm:py-9 lg:grid-cols-[4rem_1fr_14rem_3rem]"
                >
                  <span className="text-sm font-semibold text-foreground/60 tabular-nums">0{i + 1}</span>
                  <span>
                    <span className="block text-3xl leading-tight font-semibold transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-3 sm:text-5xl">
                      {c.title.split(":")[0]}
                    </span>
                    <span className="mt-2 block text-muted-foreground">
                      {c.partners[0]} · {c.period}
                    </span>
                  </span>
                  <span className="hidden text-right lg:block">
                    <span className="block text-3xl font-semibold text-primary tabular-nums">{c.results[0].value}</span>
                    <span className="block text-sm text-muted-foreground">{c.results[0].label}</span>
                  </span>
                  <span className="grid size-11 place-items-center rounded-full bg-muted text-primary transition-colors duration-300 group-hover:bg-primary group-hover:text-primary-foreground">
                    <ArrowRight className="size-5" aria-hidden />
                  </span>
                </Link>
              </Rise>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* How we count: term left, plain meaning right                         */
/* ------------------------------------------------------------------ */

/** One icon per measure, in the order things happen. */
const COUNT_ICONS: Record<string, typeof Eye> = {
  Impressions: Eye,
  Interactions: ChatLines,
  Connected: UserLove,
  "Indicated decisions": Heart,
  "Trained and equipped": GraduationCap,
};

export function HowWeCount() {
  const [ref, shown] = useInView<HTMLDivElement>();
  const [band, bandShown] = useInView<HTMLDivElement>();
  return (
    <section id="how-we-count" aria-labelledby="count-title" className="pattern-navy scroll-mt-16 bg-primary py-24 text-primary-foreground sm:py-32">
      <Container>
        <div ref={ref}>
          <p className="text-sm font-semibold tracking-[0.14em] text-accent uppercase">How we count</p>
          <h2 id="count-title" className="mt-4 max-w-3xl text-4xl leading-[1.02] font-medium sm:text-6xl">
            <MaskWords text="What our numbers mean" show={shown} />
          </h2>
        </div>

        {/* One white band: the five measures in the order they happen, each an icon, the term and what it means */}
        <div ref={band} className="mt-12 overflow-hidden rounded-md bg-white text-foreground sm:mt-16">
          <dl className="grid md:grid-cols-2 xl:grid-cols-5">
            {howWeCount.map((h, i) => {
              const Icon = COUNT_ICONS[h.term] ?? Eye;
              return (
                <div
                  key={h.term}
                  className={cn(
                    "border-foreground/10 p-7 transition-[opacity,translate] duration-700 sm:p-8 motion-reduce:transition-none",
                    !bandShown && "translate-y-6 opacity-0",
                    i > 0 && "border-t md:border-t-0",
                    i % 2 === 1 && "md:border-l",
                    i >= 2 && "md:border-t xl:border-t-0",
                    i > 0 && "xl:border-l",
                  )}
                  style={{ transitionTimingFunction: EASE_OUT, transitionDelay: bandShown ? `${i * 110}ms` : "0ms" }}
                >
                  <dt>
                    <span aria-hidden className="grid size-12 place-items-center rounded-md bg-primary/[0.07] text-primary">
                      <Icon className="size-6" />
                    </span>
                    <span className="mt-6 block text-xl leading-tight font-semibold xl:min-h-[2lh]">{h.term}</span>
                  </dt>
                  <dd className="mt-3 text-sm leading-relaxed text-muted-foreground">{h.definition}</dd>
                </div>
              );
            })}
          </dl>

          {/* the rule behind every figure */}
          <p className="border-t border-foreground/10 bg-muted px-7 py-5 text-sm font-medium sm:px-8">
            Each year is counted on its own. We never add people across years, because one person can be reached more than once.
          </p>
        </div>
      </Container>
    </section>
  );
}
