"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, SoundHigh, SoundOff } from "iconoir-react";
import { ebenezer, extendedValues, statements, timeline, values, vision2031, whyDigital } from "@/content/about";
import { pillars } from "@/content/work";
import { photos, type Media } from "@/content/media";
import { Container } from "./container";
import { PhotoRow } from "./photo-row";
import { YearDial } from "./year-dial";
import { MaskWords, Rise, useInView } from "./motion";
import { cn } from "@/lib/utils";

/** Small tracked label above a section title (the site-wide eyebrow). */
function Eyebrow({ children, className }: { children: React.ReactNode; className?: string }) {
  return <p className={cn("text-sm font-semibold tracking-[0.14em] text-primary/80 uppercase", className)}>{children}</p>;
}

/* ------------------------------------------------------------------ */
/* Purpose, vision, mission: one band of three joined cards            */
/* ------------------------------------------------------------------ */

export function Statements() {
  const [ref, shown] = useInView<HTMLDivElement>();
  return (
    <section aria-labelledby="statements-title" className="bg-muted py-24 sm:py-32">
      <Container>
        <Eyebrow>What drives us</Eyebrow>
        <h2 id="statements-title" className="mt-4 max-w-3xl text-4xl leading-[1.02] font-medium sm:text-6xl">
          Why we exist
        </h2>
        <div ref={ref} className="mt-12 grid grid-cols-1 overflow-hidden rounded-md bg-white sm:mt-16 md:grid-cols-3">
          {statements.map((s, i) => (
            <Rise
              key={s.label}
              show={shown}
              delay={i * 120}
              className={cn("flex min-h-72 flex-col p-8 sm:p-10", i > 0 && "border-t border-foreground/10 md:border-t-0 md:border-l")}
            >
              <span className="text-sm font-semibold text-foreground/55 tabular-nums">0{i + 1}</span>
              <h3 className="mt-8 text-sm font-semibold tracking-[0.14em] text-primary uppercase">{s.label}</h3>
              <p className="mt-3 text-2xl leading-snug font-medium sm:text-[1.75rem]">{s.text}</p>
            </Rise>
          ))}
        </div>
      </Container>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Vision 2031: a navy band with a huge gold year and the three pillars */
/* ------------------------------------------------------------------ */

export function VisionBand() {
  const [ref, shown] = useInView<HTMLDivElement>();
  return (
    <section aria-labelledby="vision-title" className="pattern-navy overflow-hidden bg-primary py-24 text-primary-foreground sm:py-32">
      <Container>
        <div ref={ref} className="grid grid-cols-1 items-end gap-10 lg:grid-cols-12">
          <p
            aria-hidden
            className="text-[clamp(6rem,19vw,17rem)] leading-[0.8] font-medium tracking-[-0.05em] text-accent tabular-nums lg:col-span-6"
          >
            <MaskWords text="2031" show={shown} />
          </p>
          <div className="lg:col-span-6 lg:pb-4">
            <Eyebrow className="text-accent">Vision 2031</Eyebrow>
            <h2 id="vision-title" className="mt-4 text-3xl leading-[1.1] font-medium sm:text-4xl xl:text-5xl">
              <MaskWords text={vision2031} show={shown} delay={200} step={35} />
            </h2>
          </div>
        </div>

        <ul className="mt-20 grid grid-cols-1 border-t border-white/15 md:grid-cols-3">
          {pillars.map((p, i) => (
            <li key={p.id} className={cn("py-10 md:px-8 md:py-12 md:first:pl-0 md:last:pr-0", i > 0 && "border-t border-white/15 md:border-t-0 md:border-l")}>
              <Rise show={shown} delay={500 + i * 120}>
                <p className="text-sm font-semibold tracking-[0.14em] text-accent uppercase">{p.name}</p>
                <h3 className="mt-4 text-2xl leading-tight font-semibold sm:text-3xl">{p.plainTitle}</h3>
                <p className="mt-3 leading-relaxed text-white/75">{p.summary}</p>
                <Link
                  href={`/our-work#${p.id}`}
                  className="mt-6 inline-flex items-center gap-1.5 font-medium text-white underline-offset-4 hover:underline"
                >
                  How we do it <ArrowRight className="size-4" aria-hidden />
                </Link>
              </Rise>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Values: three huge words, then how we work                          */
/* ------------------------------------------------------------------ */

export function Values() {
  return (
    <section aria-labelledby="values-title" className="py-24 sm:py-32">
      <Container>
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Eyebrow>Our values</Eyebrow>
            <h2 id="values-title" className="mt-4 text-4xl leading-[1.02] font-medium sm:text-5xl">
              What we hold to
            </h2>
          </div>
          <ol className="lg:col-span-8">
            {values.map((v, i) => (
              <ValueRow key={v} word={v} index={i} />
            ))}
          </ol>
        </div>

        <div className="mt-20 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <p className="text-sm font-semibold tracking-[0.14em] text-primary/80 uppercase lg:col-span-4">How we work</p>
          <ul className="grid grid-cols-2 overflow-hidden rounded-md bg-muted sm:grid-cols-4 lg:col-span-8">
            {extendedValues.map((v, i) => (
              <li
                key={v}
                className={cn(
                  "px-5 py-6 text-lg font-semibold sm:px-6",
                  i % 2 === 1 && "border-l border-foreground/10",
                  i >= 2 && "border-t border-foreground/10 sm:border-t-0",
                  i === 2 && "sm:border-l",
                )}
              >
                {v}
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}

function ValueRow({ word, index }: { word: string; index: number }) {
  const [ref, shown] = useInView<HTMLLIElement>();
  return (
    <li ref={ref} className="flex items-baseline gap-6 border-t border-foreground/10 py-5 last:border-b sm:gap-10">
      <span className="w-8 text-sm font-semibold text-foreground/55 tabular-nums">0{index + 1}</span>
      <span className="text-[clamp(3rem,8vw,7.5rem)] leading-[0.95] font-medium tracking-[-0.04em]">
        <MaskWords text={word} show={shown} />
      </span>
    </li>
  );
}

/* ------------------------------------------------------------------ */
/* Why digital: photo on one side, words on the other, alternating     */
/* ------------------------------------------------------------------ */

const whyPhotos: Media[] = [photos.campusSummit2025, photos.trainingSession];

export function WhyDigital() {
  return (
    <section aria-labelledby="why-title" className="pb-24 sm:pb-32">
      <Container>
        <Eyebrow>Why digital</Eyebrow>
        <h2 id="why-title" className="mt-4 max-w-3xl text-4xl leading-[1.02] font-medium sm:text-6xl">
          A mission field and a battleground
        </h2>
        <div className="mt-14 flex flex-col gap-16 sm:mt-20 sm:gap-24">
          {whyDigital.map((w, i) => (
            <PhotoRow key={w.title} title={w.title} text={w.text} photo={whyPhotos[i]} flip={i % 2 === 1} index={i} />
          ))}
        </div>
      </Container>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Ebenezer: one pinned navy panel. As you scroll, the year counts over */
/* a ruler and the milestone it has reached appears under it.          */
/* Phones: the verse, then the milestones as a list.                    */
/* ------------------------------------------------------------------ */

const milestones = [...timeline].reverse(); // oldest first, so the story moves forward

export function Ebenezer() {
  const track = useRef<HTMLDivElement>(null);
  const [sound, setSound] = useState(true);

  return (
    <section aria-labelledby="ebenezer-title" className="bg-primary text-primary-foreground lg:bg-transparent">
      {/* Wide screens: a tall track with the panel pinned inside it. The verse on the left;
          the year, its milestone and the ruler on navy on the right, a little over half the width. */}
      <div ref={track} className="relative hidden lg:block" style={{ height: `${milestones.length * 45 + 100}svh` }}>
        <div className="sticky top-0 grid h-svh grid-cols-[45fr_55fr] overflow-hidden bg-primary text-primary-foreground">
          {/* Left: the verse, big, left-aligned, on white */}
          <div className="flex flex-col justify-center bg-background pt-20 pr-10 pl-20 text-foreground">
            <Eyebrow>Ebenezer</Eyebrow>
            <h2
              id="ebenezer-title"
              className="mt-6 max-w-2xl text-[clamp(3.5rem,5.4vw,6rem)] leading-[1] font-medium tracking-[-0.035em] text-balance"
            >
              {ebenezer.verse}
            </h2>
            <p className="mt-6 text-xl text-muted-foreground">{ebenezer.reference}</p>
          </div>

          {/* Right: the counter */}
          <div className="relative isolate flex flex-col bg-primary pt-32 pr-20 pb-12 pl-16">
            {/* Counting sound on/off */}
            <button
              type="button"
              role="switch"
              aria-checked={sound}
              onClick={() => setSound((v) => !v)}
              className="inline-flex h-10 shrink-0 cursor-pointer items-center gap-2.5 self-end rounded-full bg-white/10 pr-3.5 pl-2 text-sm font-medium backdrop-blur transition-colors hover:bg-white/20"
            >
              <span aria-hidden className={cn("relative h-6 w-10 rounded-full transition-colors duration-200", sound ? "bg-accent" : "bg-white/25")}>
                <span
                  className={cn(
                    "absolute top-0.5 left-0.5 size-5 rounded-full bg-white shadow transition-transform duration-200",
                    sound && "translate-x-4",
                  )}
                />
              </span>
              {sound ? <SoundHigh className="size-4" aria-hidden /> : <SoundOff className="size-4 text-white/60" aria-hidden />}
              Sound
            </button>

            <YearDial milestones={milestones} track={track} sound={sound} />
          </div>
        </div>
      </div>

      {/* Phones and tablets: the verse, then the milestones. On wide screens the list stays for screen readers. */}
      <div className="px-5 pt-20 sm:px-10 lg:hidden">
        <Eyebrow className="text-accent">Ebenezer</Eyebrow>
        <p className="mt-4 max-w-md text-3xl leading-[1.1] font-medium sm:text-4xl">“{ebenezer.verse}”</p>
        <p className="mt-3 text-white/70">{ebenezer.reference}</p>
      </div>
      <ol className="px-5 pt-10 pb-16 sm:px-10 lg:sr-only">
        {milestones.map((m) => (
          <li key={m.year} className="border-t border-white/15 py-8">
            <p className="text-sm font-semibold text-accent tabular-nums">{m.year}</p>
            <p className="mt-3 text-xl leading-snug font-medium sm:text-2xl">{m.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
