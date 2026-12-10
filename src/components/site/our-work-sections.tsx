"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "iconoir-react";
import { pillars, type Pillar } from "@/content/work";
import { pillarStats } from "@/content/impact";
import { photos, posters, toolPosters, type Media } from "@/content/media";
import { Container } from "./container";
import { CountUp, EASE_IN_OUT, EASE_OUT, MaskWords, Rise, useInView } from "./motion";
import { cn } from "@/lib/utils";

/* ------------------------------------------------------------------ */
/* How it fits together: the reports' pathway as a funnel of numbers     */
/* ------------------------------------------------------------------ */

/** Totals January 2022 to September 2026, summed from the yearly report figures. */
const FUNNEL = [
  { step: "Seen", value: "163M", label: "Times our content appeared on screens", h: 100 },
  { step: "Engaged", value: "26.5M", label: "Likes, comments, shares and messages", h: 72 },
  { step: "Decided", value: "259,469", label: "Told us they decided to follow Jesus", h: 46 },
  { step: "Followed up", value: "30,095", label: "Connected to a mentor (2022 to 2025)", h: 28 },
];

export function Funnel() {
  const [ref, shown] = useInView<HTMLOListElement>();
  return (
    <section aria-labelledby="funnel-title" className="py-24 sm:py-32">
      <Container>
        <p className="text-sm font-semibold tracking-[0.14em] text-primary/80 uppercase">How it fits together</p>
        <h2 id="funnel-title" className="mt-4 max-w-3xl text-4xl leading-[1.02] font-medium sm:text-6xl">
          From a scroll to a church
        </h2>
        <ol ref={ref} className="mt-14 grid grid-cols-2 gap-x-3 gap-y-10 sm:mt-20 lg:grid-cols-4">
          {FUNNEL.map((f, i) => (
            <li key={f.step} className="flex flex-col">
              {/* the bar grows up from the baseline, each shorter than the last */}
              <div className="flex h-40 items-end sm:h-56">
                <div
                  className="w-full origin-bottom rounded-md bg-primary"
                  style={{
                    height: `${f.h}%`,
                    opacity: 0.35 + i * 0.22,
                    transform: shown ? "none" : "scaleY(0)",
                    transition: `transform 1100ms ${EASE_OUT} ${i * 140}ms`,
                  }}
                />
              </div>
              <p className="mt-5 text-sm font-semibold tracking-[0.14em] text-primary/80 uppercase">
                0{i + 1} · {f.step}
              </p>
              <p className="mt-2 text-4xl leading-none font-semibold tracking-[-0.03em] text-primary tabular-nums sm:text-5xl">
                <CountUp value={f.value} run={shown} delay={200 + i * 140} />
              </p>
              <p className="mt-2 text-[0.95rem] text-muted-foreground">{f.label}</p>
            </li>
          ))}
        </ol>
        <p className="mt-10 text-sm text-muted-foreground">
          January 2022 to September 2026, from our reports.{" "}
          <Link href="/impact#how-we-count" className="font-medium text-primary hover:underline">
            How we count
          </Link>
        </p>
      </Container>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* The three pillars                                                    */
/* ------------------------------------------------------------------ */

/** A short line and a picture for each highlight (the full text lives in work.ts). */
const DETAIL: Record<Pillar["id"], { short: string; media: Media; href: string }[]> = {
  content: [
    { short: "Short outreaches at Easter, Christmas and New Year, with churches and artists.", media: posters.easter2026Love, href: "/impact#case-studies" },
    { short: "Tesfa, HabeshaStudent, EveryBarataa and EveryStudent, every day.", media: posters.christmas2025Joy, href: "/products#share" },
    { short: "Mentors walk with people; Addis Hiwot helps new believers start.", media: posters.campusChristmasHope, href: "/resources#walk" },
  ],
  community: [
    { short: "Student-led teams on 29 campuses run their own outreach.", media: photos.campusSummit2026, href: "/our-work/campus-movement" },
    { short: "Five weeks of skills and faith; 328 young people in three cohorts.", media: photos.bootcampClosing2026, href: "/our-work/bootcamp" },
    { short: "Digital Mission, Purity and Parenting, in churches and online.", media: photos.trainingSession, href: "/for-churches" },
  ],
  innovation: [
    { short: "Church management, now used by 289 churches.", media: toolPosters.yotor, href: "/products#yotor" },
    { short: "MyFellow, event tools and EasyGive.", media: toolPosters.myfellow, href: "/tools" },
    { short: "#HACKADDIS and campus hackathons build tools, films and songs.", media: photos.hackaddis2024, href: "/our-work/hackathons" },
  ],
};

const TONE: Record<Pillar["id"], { section: string; ink: string; soft: string; stat: string; line: string; eyebrow: string }> = {
  content: { section: "bg-background", ink: "", soft: "text-muted-foreground", stat: "text-primary", line: "border-foreground/10", eyebrow: "text-primary/80" },
  community: { section: "bg-muted", ink: "", soft: "text-muted-foreground", stat: "text-primary", line: "border-foreground/10", eyebrow: "text-primary/80" },
  innovation: { section: "bg-primary pattern-navy", ink: "text-white", soft: "text-white/75", stat: "text-accent", line: "border-white/15", eyebrow: "text-accent" },
};

export function PillarSections() {
  return (
    <>
      {pillars.map((p, i) => (
        <PillarSection key={p.id} pillar={p} index={i} />
      ))}
    </>
  );
}

function PillarSection({ pillar: p, index }: { pillar: Pillar; index: number }) {
  const tone = TONE[p.id];
  const stat = pillarStats[p.id];
  const [head, headShown] = useInView<HTMLDivElement>();
  const [cards, cardsShown] = useInView<HTMLUListElement>();
  return (
    <section id={p.id} aria-labelledby={`${p.id}-title`} className={cn("scroll-mt-16 overflow-hidden py-24 sm:py-32", tone.section, tone.ink)}>
      <Container>
        <div ref={head}>
          <p className={cn("text-sm font-semibold tracking-[0.14em] uppercase", tone.eyebrow)}>
            0{index + 1} · {p.plainTitle}
          </p>
          {/* the pillar's name, huge, rising from its mask */}
          <h2 id={`${p.id}-title`} className="mt-3 text-[clamp(4rem,12vw,10.5rem)] leading-[0.9] font-medium tracking-[-0.05em]">
            <MaskWords text={p.name} show={headShown} />
          </h2>
          <div className="mt-8 grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
            <Rise show={headShown} delay={300} className="lg:col-span-7">
              <p className={cn("max-w-xl text-lg sm:text-xl", tone.soft)}>{p.summary}</p>
            </Rise>
            <div className={cn("border-t pt-5 lg:col-span-5", tone.line)}>
              <p className={cn("text-6xl leading-none font-semibold tracking-[-0.03em] tabular-nums sm:text-7xl", tone.stat)}>
                <CountUp value={stat.value} run={headShown} delay={250} />
              </p>
              <p className={cn("mt-3", tone.soft)}>{stat.label}</p>
            </div>
          </div>
        </div>

        <ul ref={cards} className="mt-14 grid grid-cols-1 gap-3 sm:mt-20 md:grid-cols-3">
          {p.highlights.map((h, i) => {
            const d = DETAIL[p.id][i];
            return (
              <li key={h.title}>
                <Link href={d.href} className="group flex flex-col">
                <div
                  // Innovation's cards are 4:5, the shape of the product posters, so their words show whole
                  className={cn("relative overflow-hidden rounded-md bg-black/10", p.id === "innovation" ? "aspect-[4/5]" : "aspect-[4/3]")}
                  style={{
                    clipPath: cardsShown ? "inset(0 0 0 0 round 6px)" : "inset(100% 0 0 0 round 6px)",
                    transition: `clip-path 1000ms ${EASE_IN_OUT} ${i * 140}ms`,
                  }}
                >
                  <Image
                    src={d.media.src}
                    alt={d.media.alt}
                    fill
                    sizes="(min-width: 768px) 33vw, 100vw"
                    placeholder="blur"
                    className="object-cover object-[center_30%] transition-transform duration-[1400ms] group-hover:scale-105"
                    style={{ transform: cardsShown ? "none" : "scale(1.15)", transitionTimingFunction: EASE_OUT, transitionDelay: `${i * 140}ms` }}
                  />
                </div>
                <Rise show={cardsShown} delay={300 + i * 140}>
                  <h3 className="mt-5 text-2xl leading-tight font-semibold">{h.title}</h3>
                  <p className={cn("mt-2", tone.soft)}>{d.short}</p>
                  <span className={cn("mt-4 inline-flex items-center gap-1.5 font-semibold", p.id === "innovation" ? "text-accent" : "text-primary")}>
                    See more <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden />
                  </span>
                </Rise>
                </Link>
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Jump links under the hero                                            */
/* ------------------------------------------------------------------ */

export function PillarIndex() {
  const [ref, shown] = useInView<HTMLOListElement>();
  return (
    <Container className="py-10 sm:py-14">
      <ol ref={ref} className="grid grid-cols-1 overflow-hidden rounded-md bg-muted sm:grid-cols-3">
        {pillars.map((p, i) => (
          <li key={p.id} className={cn(i > 0 && "border-t border-foreground/10 sm:border-t-0 sm:border-l")}>
            <Rise show={shown} delay={i * 100}>
              <a href={`#${p.id}`} className="group flex items-center justify-between gap-4 p-6 transition-colors hover:bg-[#ececec] sm:p-7">
                <span>
                  <span className="block text-sm font-semibold text-foreground/70 tabular-nums">0{i + 1}</span>
                  <span className="mt-1 block text-3xl font-semibold">{p.name}</span>
                  <span className="mt-1 block text-muted-foreground">{p.plainTitle}</span>
                </span>
                <ArrowRight className="size-5 shrink-0 rotate-90 text-primary transition-transform duration-300 group-hover:translate-y-1" aria-hidden />
              </a>
            </Rise>
          </li>
        ))}
      </ol>
    </Container>
  );
}
