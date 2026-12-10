"use client";

import { useRef, useState, type ComponentType, type SVGProps } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUpRight, Book, Calendar, Church, Donate, HeadsetHelp, Leaf, QuestionMark, Reports } from "iconoir-react";
import { productGroups, productPath, type Product } from "@/content/products";
import { productLogos } from "@/content/product-logos";
import { photos, posters, type Media } from "@/content/media";
import { headlineStats } from "@/content/impact";
import { reports } from "@/content/movements";
import { caseStudies } from "@/content/case-studies";
import { trainingPackages } from "@/content/training";
import { Container } from "./container";
import { CountUp, EASE_IN_OUT, MaskWords, Rise, useInView } from "./motion";
import { cn } from "@/lib/utils";

type Icon = ComponentType<SVGProps<SVGSVGElement>>;

/* ------------------------------------------------------------------ */
/* Hero: "Start where you are" — five doors, one per need               */
/* ------------------------------------------------------------------ */

const DOORS: { label: string; href: string; icon: Icon; tone: string }[] = [
  { label: "I have questions about God", href: "#share", icon: QuestionMark, tone: "bg-accent text-foreground" },
  { label: "I need someone to talk to", href: "#walk", icon: HeadsetHelp, tone: "bg-warm text-white" },
  { label: "I want to grow in faith", href: "#grow", icon: Leaf, tone: "bg-success text-white" },
  { label: "I lead a church", href: "#churches", icon: Church, tone: "bg-primary text-white" },
  { label: "I want to know your work", href: "#learn", icon: Reports, tone: "bg-white text-foreground ring-1 ring-foreground/10" },
];

export function ResourcesHero() {
  return (
    <section className="overflow-hidden">
      <style>{HERO_CSS}</style>
      <Container className="grid grid-cols-1 items-center gap-12 pt-10 pb-20 sm:pt-16 lg:grid-cols-12 lg:gap-10 lg:pb-28">
        <div className="lg:col-span-6">
          <p className="rs-rise text-sm font-semibold tracking-[0.14em] text-primary/80 uppercase" style={{ "--i": 0 } as React.CSSProperties}>
            Resources
          </p>
          <h1 className="mt-5 text-5xl leading-[1.02] font-medium sm:text-6xl xl:text-7xl">
            <span className="rs-line" style={{ "--i": 0 } as React.CSSProperties}>
              <span>Start where</span>
            </span>
            <span className="rs-line text-primary" style={{ "--i": 1 } as React.CSSProperties}>
              <span>you are.</span>
            </span>
          </h1>
          <p className="rs-rise mt-6 max-w-md text-lg text-muted-foreground" style={{ "--i": 1 } as React.CSSProperties}>
            Help for you, tools for your church, and the story of our work.
          </p>
        </div>

        {/* the doors */}
        <nav aria-label="Start where you are" className="lg:col-span-6">
          <p className="rs-rise text-sm font-semibold text-muted-foreground" style={{ "--i": 2 } as React.CSSProperties}>
            Which sounds like you?
          </p>
          <ul className="mt-4 flex flex-col gap-2.5">
            {DOORS.map((d, i) => (
              <li key={d.href} className="rs-door" style={{ "--i": i } as React.CSSProperties}>
                <a
                  href={d.href}
                  className={cn(
                    "group flex items-center gap-4 rounded-full py-2.5 pr-5 pl-2.5 transition-[translate] duration-300 hover:translate-x-2",
                    d.tone,
                  )}
                >
                  <span className="grid size-11 shrink-0 place-items-center rounded-full bg-white/25">
                    <d.icon className="size-5" aria-hidden />
                  </span>
                  <span className="flex-1 text-base font-semibold sm:text-lg">{d.label}</span>
                  <ArrowDown className="size-5 transition-transform duration-300 group-hover:translate-y-0.5" aria-hidden />
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </Container>
    </section>
  );
}

const HERO_CSS = `
@keyframes rs-line { from { transform: translateY(110%); } to { transform: none; } }
@keyframes rs-rise { from { opacity: 0; transform: translateY(14px); } to { opacity: 1; transform: none; } }
@keyframes rs-door { from { opacity: 0; transform: translateX(60px); } to { opacity: 1; transform: none; } }
.rs-line { display: block; padding-bottom: 0.1em; margin-bottom: -0.1em; clip-path: inset(-0.6em -0.6em 0 -0.6em); }
.rs-line > span { display: block; }
@media (prefers-reduced-motion: no-preference) {
  html[data-loaded] .rs-line > span { animation: rs-line 1s cubic-bezier(0.22, 1, 0.36, 1) both; animation-delay: calc(0.15s + var(--i, 0) * 0.12s); }
  html[data-loaded] .rs-rise { animation: rs-rise 0.8s cubic-bezier(0.22, 1, 0.36, 1) both; animation-delay: calc(0.3s + var(--i, 0) * 0.2s); }
  html[data-loaded] .rs-door { animation: rs-door 0.8s cubic-bezier(0.22, 1, 0.36, 1) both; animation-delay: calc(0.55s + var(--i) * 0.09s); }
}
`;

/* ------------------------------------------------------------------ */
/* Something hard right now: a calm navy band                           */
/* ------------------------------------------------------------------ */

export function HardTimes() {
  const [ref, shown] = useInView<HTMLDivElement>();
  return (
    <section id="find-help" aria-labelledby="hard-title" className="pattern-navy scroll-mt-16 bg-primary py-20 text-primary-foreground sm:py-28">
      <Container>
        <div ref={ref} className="grid grid-cols-1 items-end gap-10 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <p className="text-sm font-semibold tracking-[0.14em] text-accent uppercase">Going through something hard?</p>
            <h2 id="hard-title" className="mt-4 text-4xl leading-[1.04] font-medium sm:text-6xl">
              <MaskWords text="You are not alone." show={shown} />
            </h2>
            <Rise show={shown} delay={400}>
              <p className="mt-5 max-w-xl text-lg text-white/80">
                Our trained mentors listen, in private and for free. In danger right now? Call local emergency services or someone you trust.
              </p>
            </Rise>
          </div>
          <Rise show={shown} delay={550} className="lg:col-span-4 lg:justify-self-end">
            <a
              href="#walk"
              className="inline-flex h-14 items-center gap-2 rounded-full bg-accent px-7 text-lg font-semibold text-foreground transition-colors hover:bg-accent/90"
            >
              Talk to a mentor <ArrowDown className="size-5" aria-hidden />
            </a>
          </Rise>
        </div>
      </Container>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Find help: one row per need, the platforms as joined links            */
/* ------------------------------------------------------------------ */

const NEEDS: { id: "share" | "walk" | "grow"; question: string; icon: Icon; tone: string; ink: string }[] = [
  { id: "share", question: "I have questions about God", icon: QuestionMark, tone: "bg-accent", ink: "text-foreground" },
  { id: "walk", question: "I need someone to talk to", icon: HeadsetHelp, tone: "bg-warm", ink: "text-white" },
  { id: "grow", question: "I want to grow in faith", icon: Leaf, tone: "bg-success", ink: "text-white" },
];

export function FindHelp() {
  return (
    <section aria-label="Find help" className="py-20 sm:py-28">
      <Container className="flex flex-col gap-16 sm:gap-20">
        {NEEDS.map((n) => (
          <NeedRow key={n.id} need={n} />
        ))}
      </Container>
    </section>
  );
}

function NeedRow({ need: n }: { need: (typeof NEEDS)[number] }) {
  const g = productGroups.find((x) => x.id === n.id)!;
  const [ref, shown] = useInView<HTMLDivElement>();
  return (
    <div id={n.id} ref={ref} className="grid scroll-mt-28 grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-10">
      <div
        className={cn("flex min-h-56 flex-col justify-between rounded-md p-8 lg:col-span-4", n.tone, n.ink)}
        style={{
          clipPath: shown ? "inset(0 0 0 0 round 6px)" : "inset(0 100% 0 0 round 6px)",
          transition: "clip-path 1000ms cubic-bezier(0.65, 0, 0.35, 1)",
        }}
      >
        <n.icon className="size-10" aria-hidden />
        <div>
          <h2 className="mt-10 text-3xl leading-[1.08] font-semibold sm:text-4xl">{n.question}</h2>
          <p className="mt-3 opacity-80">{g.intro}</p>
        </div>
      </div>

      <ul className="self-start overflow-hidden rounded-md bg-muted lg:col-span-8">
        {g.items.map((p, i) => (
          <li key={p.name} className={cn(i > 0 && "border-t border-foreground/10")}>
            <Rise show={shown} delay={200 + i * 80}>
              <PlatformLink product={p} />
            </Rise>
          </li>
        ))}
      </ul>
    </div>
  );
}

function PlatformLink({ product: p }: { product: Product }) {
  const logo = productLogos[p.name];
  const name = p.name.replace(" (TMM)", "");
  const external = Boolean(p.href);
  const body = (
    <>
      <span className="grid size-14 shrink-0 place-items-center rounded-md bg-white p-2 transition-transform duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:-rotate-6 group-hover:scale-110">
        {logo ? <Image src={logo} alt="" sizes="56px" className="size-full object-contain" /> : <Book className="size-6 text-primary" aria-hidden />}
      </span>
      <span className="min-w-0 flex-1">
        <span className="block text-xl leading-tight font-semibold sm:text-2xl">
          {name}
          {p.localName && (
            <span lang="am" className="ml-2 text-base font-medium text-muted-foreground">
              {p.localName}
            </span>
          )}
        </span>
        <span className="mt-1 block text-muted-foreground">
          {p.tagline}
          {p.language && <span className="text-foreground/60"> · {p.language}</span>}
        </span>
      </span>
      <span className="grid size-10 shrink-0 place-items-center rounded-full bg-white text-primary transition-colors duration-300 group-hover:bg-primary group-hover:text-primary-foreground">
        {external ? <ArrowUpRight className="size-4" aria-hidden /> : <ArrowRight className="size-4" aria-hidden />}
      </span>
    </>
  );
  const cls = "group flex items-center gap-5 p-5 transition-colors duration-300 hover:bg-[#ececec] sm:p-6";
  return external ? (
    <a href={p.href} target="_blank" rel="noreferrer" className={cls}>
      {body}
      <span className="sr-only">(opens in a new tab)</span>
    </a>
  ) : (
    <Link href={productPath(p)} className={cls}>
      {body}
    </Link>
  );
}

/* ------------------------------------------------------------------ */
/* For churches: a navy band with one joined white band of two halves  */
/* (training, tools): photo uncovered from below, number, bold title,   */
/* one counted figure, the names as pills or logos, a round arrow.      */
/* ------------------------------------------------------------------ */

const equipTools = productGroups.find((g) => g.id === "equip")!.items;
/** Tools without a logo yet get an icon for what they do. */
const toolIcons: Record<string, Icon> = { "Event management": Calendar, EasyGive: Donate };

const churchHalves: {
  title: string;
  href: string;
  media: Media;
  figure: { value: string; label: string };
  linkLabel: string;
  names?: string[];
  logos?: Product[];
}[] = [
  {
    title: "Training for churches",
    href: "/for-churches#training",
    media: photos.trainingSession,
    figure: { value: headlineStats.find((st) => st.label.startsWith("Believers trained"))!.value, label: "Believers trained since 2022" },
    linkLabel: "See the trainings",
    names: trainingPackages.slice(0, 5).map((t) => t.name),
  },
  {
    title: "Tools for churches",
    href: "/tools",
    media: photos.churchTraining,
    figure: { value: "289", label: "Churches using Yotor" },
    linkLabel: "See the tools",
    logos: equipTools,
  },
];

export function ChurchesBand() {
  const [ref, shown] = useInView<HTMLDivElement>();
  const [band, bandShown] = useInView<HTMLDivElement>();
  return (
    <section id="churches" aria-labelledby="churches-title" className="pattern-navy scroll-mt-16 bg-primary py-24 text-primary-foreground sm:py-32">
      <Container>
        <div ref={ref}>
          <p className="text-sm font-semibold tracking-[0.14em] text-accent uppercase">For churches</p>
          <h2 id="churches-title" className="mt-4 max-w-3xl text-4xl leading-[1.02] font-medium sm:text-6xl">
            <MaskWords text="Training and tools for your church" show={shown} />
          </h2>
        </div>

        <div ref={band} className="mt-12 grid overflow-hidden rounded-md bg-white text-foreground sm:mt-16 md:grid-cols-2 md:divide-x md:divide-foreground/10">
          {churchHalves.map((h, i) => (
            <Rise key={h.title} show={bandShown} delay={i * 140} className="border-t border-foreground/10 first:border-t-0 md:border-t-0">
              <Link href={h.href} className="group flex h-full flex-col">
                {/* the photo is uncovered from below */}
                <span
                  className="relative block aspect-[16/9] overflow-hidden bg-muted transition-[clip-path] duration-[1300ms] motion-reduce:transition-none"
                  style={{
                    clipPath: bandShown ? "inset(0 0 0 0)" : "inset(100% 0 0 0)",
                    transitionTimingFunction: EASE_IN_OUT,
                    transitionDelay: bandShown ? `${200 + i * 140}ms` : "0ms",
                  }}
                >
                  <Image
                    src={h.media.src}
                    alt=""
                    fill
                    sizes="(min-width: 768px) 50vw, 100vw"
                    placeholder="blur"
                    className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                  />
                </span>

                <span className="flex flex-1 flex-col p-7 sm:p-10">
                  <span className="flex items-start justify-between gap-6">
                    <span>
                      <span className="block text-sm font-semibold text-foreground/60 tabular-nums">0{i + 1}</span>
                      <span className="mt-2 block text-2xl leading-tight font-semibold sm:text-3xl">{h.title}</span>
                    </span>
                    <span className="text-right">
                      <span className="block text-4xl font-semibold tracking-[-0.03em] text-primary tabular-nums sm:text-5xl">
                        <CountUp value={h.figure.value} run={bandShown} delay={300 + i * 140} />
                      </span>
                      <span className="mt-1 block max-w-[12rem] text-sm text-muted-foreground">{h.figure.label}</span>
                    </span>
                  </span>

                  {h.names && (
                    <span className="mt-8 flex flex-wrap gap-2">
                      {h.names.map((n) => (
                        <span key={n} className="rounded-full bg-muted px-3.5 py-1.5 text-sm font-medium">
                          {n}
                        </span>
                      ))}
                    </span>
                  )}
                  {h.logos && (
                    <span className="mt-8 flex flex-wrap gap-2">
                      {h.logos.map((p) => {
                        const logo = productLogos[p.name];
                        const ToolIcon = toolIcons[p.name] ?? Church;
                        return (
                          <span key={p.name} className="inline-flex items-center gap-2 rounded-full bg-muted py-1.5 pr-3.5 pl-1.5 text-sm font-medium">
                            <span className="grid size-6 place-items-center overflow-hidden rounded-full bg-white">
                              {logo ? <Image src={logo} alt="" sizes="24px" className="size-5 object-contain" /> : <ToolIcon className="size-3.5 text-primary" aria-hidden />}
                            </span>
                            {p.name}
                          </span>
                        );
                      })}
                    </span>
                  )}

                  <span className="mt-auto flex items-center justify-between gap-4 pt-10 font-semibold text-primary">
                    {h.linkLabel}
                    <span className="grid size-11 place-items-center rounded-full bg-muted text-primary transition-colors duration-300 group-hover:bg-primary group-hover:text-primary-foreground">
                      <ArrowRight className="size-5" aria-hidden />
                    </span>
                  </span>
                </span>
              </Link>
            </Rise>
          ))}
        </div>
      </Container>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Learn from our work: the hover list (as Case studies on Impact):     */
/* big titles with a key figure and a round arrow; on desktop the row's */
/* picture follows the pointer.                                          */
/* ------------------------------------------------------------------ */

function shortNumber(v: string) {
  const n = Number(v.replace(/,/g, ""));
  return n >= 1e6 ? `${Math.round(n / 1e6)}M` : v;
}

const learnRows: { title: string; text: string; href: string; media: Media; figure: { value: string; label: string } }[] = [
  {
    title: "Annual reports",
    text: "Every year since 2022, on one shelf.",
    href: "/impact#reports",
    media: photos.regionalSummit2022,
    figure: { value: String(reports.length), label: `Reports, ${reports[reports.length - 1].year} to ${reports[0].year}` },
  },
  {
    title: "Case studies",
    text: "Campaigns built with the Church.",
    href: "/impact#case-studies",
    media: posters.misikrNegn2023,
    figure: { value: String(caseStudies.length), label: "Stories, start to finish" },
  },
  {
    title: "How we count",
    text: "What our numbers mean.",
    href: "/impact#how-we-count",
    media: photos.campusSummit2025,
    figure: { value: shortNumber(headlineStats[0].value), label: "Times on screens, and how we know" },
  },
];

export function LearnBand() {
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
    <section id="learn" aria-labelledby="learn-title" className="scroll-mt-16 py-24 sm:py-32">
      <Container>
        <div ref={ref}>
          <p className="text-sm font-semibold tracking-[0.14em] text-primary/80 uppercase">Learn from our work</p>
          <h2 id="learn-title" className="mt-4 max-w-3xl text-4xl leading-[1.02] font-medium sm:text-6xl">
            <MaskWords text="Our reports and stories" show={shown} />
          </h2>
        </div>

        <ol
          ref={list}
          className="relative mt-12 border-b border-foreground/10 sm:mt-16"
          onPointerMove={onMove}
          onPointerLeave={() => setHover(null)}
        >
          {/* the floating picture (wide screens with a mouse) */}
          <div
            ref={preview}
            aria-hidden
            className="pointer-events-none absolute top-0 left-0 z-10 hidden aspect-[4/3] w-72 overflow-hidden rounded-md transition-opacity duration-300 [@media(pointer:fine)]:lg:block"
            style={{ opacity: hover === null ? 0 : 1 }}
          >
            {learnRows.map((r, i) => (
              <Image
                key={r.title}
                src={r.media.src}
                alt=""
                fill
                sizes="288px"
                className="object-cover transition-[opacity,scale] duration-500"
                style={{ opacity: hover === i ? 1 : 0, scale: hover === i ? "1" : "1.1" }}
              />
            ))}
          </div>

          {learnRows.map((r, i) => (
            <li key={r.title} onPointerEnter={() => setHover(i)} className="border-t border-foreground/10">
              <Rise show={shown} delay={150 + i * 90}>
                <Link
                  href={r.href}
                  className="group grid grid-cols-[2.5rem_1fr_auto] items-center gap-4 py-7 sm:grid-cols-[4rem_1fr_auto] sm:py-9 lg:grid-cols-[4rem_1fr_16rem_3rem]"
                >
                  <span className="text-sm font-semibold text-foreground/60 tabular-nums">0{i + 1}</span>
                  <span>
                    <span className="block text-3xl leading-tight font-semibold transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-3 sm:text-5xl">
                      {r.title}
                    </span>
                    <span className="mt-2 block text-muted-foreground">{r.text}</span>
                  </span>
                  <span className="hidden text-right lg:block">
                    <span className="block text-3xl font-semibold text-primary tabular-nums">{r.figure.value}</span>
                    <span className="block text-sm text-muted-foreground">{r.figure.label}</span>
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
