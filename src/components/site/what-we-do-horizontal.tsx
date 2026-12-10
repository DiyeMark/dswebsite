"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "iconoir-react";
import { pillars } from "@/content/work";
import { pillarStats } from "@/content/impact";
import { gallery } from "./what-we-do";
import { EASE_IN_OUT, EASE_OUT } from "./motion";
import { cn } from "@/lib/utils";
import { ProgressiveBlur } from "./progressive-blur";

/** Pictures per pillar in this version. */
const PER = 2;
const STEPS = pillars.length * PER;
const pad = (n: number) => String(n).padStart(2, "0");

/** One brand colour per pillar: the fill, a readable text shade on light grey, and a soft tint. */
const TONE = {
  content: { fill: "#e3a92b", ink: "#9a6a06", soft: "rgb(227 169 43 / 0.18)", on: "#0e1a2b" },
  community: { fill: "#a8461f", ink: "#a8461f", soft: "rgb(168 70 31 / 0.12)", on: "#ffffff" },
  innovation: { fill: "#2f6b4f", ink: "#2f6b4f", soft: "rgb(47 107 79 / 0.12)", on: "#ffffff" },
} as const;

/**
 * "What we do", horizontal version (for comparison with the stacked one).
 * The section pins to the screen and scrolling moves through it sideways:
 * - a row of pillar names along the top slides so the current one sits
 *   over the picture panel; the others fade to grey;
 * - the panel shows that pillar's two pictures; each new picture wipes in
 *   from the right over the last;
 * - on the left, the pillar's words change with it, with its key figure
 *   large at the bottom;
 * - bottom right counts the pillars (01 / 03).
 * Clicking a name scrolls to that pillar. On phones each pillar is a block
 * with its pictures in a swipeable row.
 */
export function WhatWeDoHorizontal() {
  const track = useRef<HTMLDivElement>(null);
  const [step, setStep] = useState(0);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const r = el.getBoundingClientRect();
        const travel = r.height - window.innerHeight;
        const p = travel > 0 ? Math.min(1, Math.max(0, -r.top / travel)) : 0;
        setStep(Math.min(STEPS - 1, Math.floor(p * STEPS)));
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  /** Scroll to the start of a pillar (each picture has an equal share of the scroll). */
  const goTo = (i: number) => {
    const el = track.current;
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY;
    const travel = el.offsetHeight - window.innerHeight;
    window.scrollTo({ top: top + (travel * (i * PER + 0.5)) / STEPS, behavior: "smooth" });
  };

  const active = Math.floor(step / PER);
  const pic = step % PER;
  const p = pillars[active];
  const stat = pillarStats[p.id];
  const tone = TONE[p.id];

  return (
    <section aria-labelledby="wwd-h-title" className="bg-[#fbfbfb]">
      <h2 id="wwd-h-title" className="sr-only">
        What we do
      </h2>

      {/* wide screens: pinned, moves sideways as you scroll */}
      <div ref={track} className="relative hidden lg:block" style={{ height: `${STEPS * 55 + 100}svh` }}>
        <div className="sticky top-0 h-svh overflow-clip">
          <div className="grid h-full grid-cols-[1fr_31%_14%] grid-rows-[24%_1fr]">
            {/* top band: the names */}
            <div className="relative col-span-3 border-b border-foreground/[0.05]">
              {pillars.map((x, i) => (
                <button
                  key={x.id}
                  type="button"
                  onClick={() => goTo(i)}
                  aria-current={i === active ? "true" : undefined}
                  className={cn(
                    "absolute bottom-6 -translate-x-1/2 cursor-pointer text-[clamp(2.5rem,4.3vw,4.75rem)] leading-none font-medium tracking-[-0.04em] whitespace-nowrap transition-[left,color] duration-[900ms] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary",
                    i === active ? "text-foreground" : "text-foreground/20 hover:text-foreground/50",
                  )}
                  // the current name sits over the picture panel (centre at 70.5%); the others step 36% either side
                  style={{ left: `${70.5 + (i - active) * 36}%`, transitionTimingFunction: EASE_IN_OUT }}
                >
                  {x.name}
                </button>
              ))}
              {/* column lines, carried up into the band */}
              <span aria-hidden className="absolute inset-y-0 left-[55%] w-px bg-foreground/[0.05]" />
              <span aria-hidden className="absolute inset-y-0 left-[86%] w-px bg-foreground/[0.05]" />
            </div>

            {/* left: the words */}
            <div className="relative flex flex-col justify-between overflow-hidden pt-10 pr-12 pb-12 pl-20">
              <div key={p.id} className="wwdh-in">
                {/* where you are: the section, then this pillar in its colour */}
                <p className="flex items-center justify-between gap-3">
                  <span className="text-sm font-semibold tracking-[0.14em] text-primary/80 uppercase">What we do</span>
                  <span className="text-sm font-semibold tabular-nums" style={{ color: tone.ink }}>
                    {pad(active + 1)} · {p.name}
                  </span>
                </p>

                {/* the one big line */}
                <h3 className="mt-6 max-w-xl text-[clamp(2.4rem,4vw,4rem)] leading-[1.02] font-semibold tracking-[-0.035em]">{p.plainTitle}</h3>
                <p className="mt-4 max-w-md text-lg leading-relaxed text-muted-foreground">{p.summary}</p>

                {/* the three parts of this pillar, as solid pills in its colour */}
                <ul className="mt-8 flex max-w-xl flex-wrap gap-2">
                  {p.highlights.map((h) => (
                    <li
                      key={h.title}
                      className="inline-flex h-10 items-center rounded-full px-4 text-[0.95rem] font-semibold"
                      style={{ backgroundColor: tone.fill, color: tone.on }}
                    >
                      {h.title}
                    </li>
                  ))}
                </ul>
              </div>

              <div key={`${p.id}-stat`} className="wwdh-in flex items-end justify-between gap-6" style={{ animationDelay: "120ms" }}>
                <div className="flex items-end gap-5">
                  <p className="text-[clamp(4.5rem,8.5vw,8.5rem)] leading-[0.82] font-semibold tracking-[-0.05em] tabular-nums" style={{ color: tone.ink }}>
                    {stat.value}
                  </p>
                  <p className="max-w-[12rem] pb-2 text-sm leading-snug text-muted-foreground">{stat.label}</p>
                </div>
                <Link
                  href={`/our-work#${p.id}`}
                  className="group inline-flex shrink-0 items-center gap-1.5 pb-2 text-sm font-semibold"
                  style={{ color: tone.ink }}
                >
                  How we do it <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
                </Link>
              </div>
            </div>

            {/* middle: the picture panel */}
            <div className="relative overflow-hidden transition-colors duration-700" style={{ backgroundColor: tone.fill }}>
              {pillars.flatMap((x, i) =>
                gallery[x.id].slice(0, PER).map(({ media, label, position }, j) => {
                  const n = i * PER + j;
                  return (
                    <figure
                      key={`${x.id}-${j}`}
                      aria-hidden={n !== step}
                      className="absolute inset-0"
                      style={{
                        zIndex: n,
                        clipPath: n <= step ? "inset(0 0 0 0)" : "inset(0 0 0 100%)",
                        transition: `clip-path 900ms ${EASE_IN_OUT}`,
                      }}
                    >
                      <Image
                        src={media.src}
                        alt={n === step ? media.alt : ""}
                        fill
                        loading="eager"
                        sizes="32vw"
                        placeholder="blur"
                        className="object-cover transition-transform duration-[1200ms]"
                        style={{ objectPosition: position, transform: n === step ? "none" : "scale(1.08)", transitionTimingFunction: EASE_OUT }}
                      />
                      <figcaption
                        className="absolute inset-x-0 bottom-0 h-20 transition-opacity duration-500"
                        style={{ opacity: n === step ? 1 : 0, transitionDelay: n === step ? "450ms" : "0ms" }}
                      >
                        <ProgressiveBlur />
                        <span className="absolute inset-x-5 bottom-4 text-sm font-semibold text-white">{label}</span>
                      </figcaption>
                    </figure>
                  );
                }),
              )}
              {/* which picture of this pillar */}
              <div aria-hidden className="absolute top-4 right-4 z-[100] flex gap-1.5">
                {Array.from({ length: PER }, (_, j) => (
                  <span key={j} className={cn("h-1 rounded-full bg-white transition-all duration-500", j === pic ? "w-6" : "w-1.5 opacity-50")} />
                ))}
              </div>
            </div>

            {/* right: empty margin with the counter */}
            <div className="relative">
              <p className="absolute right-8 bottom-10 flex items-center gap-3 text-sm tabular-nums">
                <span className="text-muted-foreground">{p.name}</span>
                <span>
                  <span style={{ color: tone.ink }} className="font-semibold">{pad(active + 1)}</span> <span className="text-foreground/30">|</span> {pad(pillars.length)}
                </span>
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* phones and tablets: one block per pillar */}
      <div className="flex flex-col gap-16 px-5 py-20 sm:px-10 lg:hidden">
        <p className="text-sm font-semibold tracking-[0.14em] text-primary/80 uppercase">What we do</p>
        {pillars.map((x, i) => (
          <article key={x.id}>
            <span
              className="inline-flex h-7 items-center rounded-full px-3 text-sm font-semibold"
              style={{ backgroundColor: TONE[x.id].fill, color: TONE[x.id].on }}
            >
              {pad(i + 1)} · {x.name}
            </span>
            <h3 className="mt-4 text-4xl leading-[1.05] font-semibold">{x.plainTitle}</h3>
            <p className="mt-3 text-lg text-muted-foreground">{x.summary}</p>
            <ul className="-mx-5 mt-6 flex snap-x snap-mandatory gap-2 overflow-x-auto px-5 [scrollbar-width:none] sm:-mx-10 sm:px-10 [&::-webkit-scrollbar]:hidden">
              {gallery[x.id].slice(0, PER).map(({ media, label }) => (
                <li key={label + media.alt} className="relative aspect-[4/5] w-[72%] shrink-0 snap-start overflow-hidden rounded-md sm:w-[45%]">
                  <Image src={media.src} alt={media.alt} fill sizes="72vw" placeholder="blur" className="object-cover" />
                  <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 to-transparent px-4 pt-10 pb-3 text-sm font-medium text-white">
                    {label}
                  </span>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-6xl font-semibold tracking-[-0.04em] tabular-nums" style={{ color: TONE[x.id].ink }}>
              {pillarStats[x.id].value}
            </p>
            <p className="mt-1 text-muted-foreground">{pillarStats[x.id].label}</p>
          </article>
        ))}
      </div>

      <style>{`
        @keyframes wwdh-in { from { opacity: 0; transform: translateX(28px); } to { opacity: 1; transform: none; } }
        @media (prefers-reduced-motion: no-preference) {
          .wwdh-in { animation: wwdh-in 700ms ${EASE_OUT} both; }
        }
      `}</style>
    </section>
  );
}
