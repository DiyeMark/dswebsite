"use client";

import Image from "next/image";
import type { ComponentType, SVGProps } from "react";
import { ArrowDown, ArrowUpRight, Calendar, ChatBubble, Coins } from "iconoir-react";
import { productGroups, productSlug, type Product, type ProductGroup } from "@/content/products";
import { productLogos } from "@/content/product-logos";
import { Container } from "./container";
import { MaskWords, Rise, useInView } from "./motion";
import { cn } from "@/lib/utils";

/** Journey order, then the tools for churches (kept here so client and server share it). */
const ORDER = ["share", "walk", "grow", "equip"] as const;
type GroupId = (typeof ORDER)[number];

/** One colour per group, the same as the homepage journey. */
const TONE: Record<GroupId, { band: string; pattern: string; ink: string; soft: string; dot: string; label: string }> = {
  share: { band: "bg-accent", pattern: "pattern-gold", ink: "text-foreground", soft: "text-foreground/75", dot: "bg-accent", label: "Step 01" },
  walk: { band: "bg-warm", pattern: "pattern-terracotta", ink: "text-white", soft: "text-white/80", dot: "bg-warm", label: "Step 02" },
  grow: { band: "bg-success", pattern: "pattern-green", ink: "text-white", soft: "text-white/80", dot: "bg-success", label: "Step 03" },
  equip: { band: "bg-primary", pattern: "pattern-navy", ink: "text-white", soft: "text-white/80", dot: "bg-primary", label: "For churches" },
};

/** Icons for tools without a logo mark yet. */
const FALLBACK: Record<string, ComponentType<SVGProps<SVGSVGElement>>> = {
  "Event management": Calendar,
  EasyGive: Coins,
  "AI Persona": ChatBubble,
};

const group = (id: GroupId) => productGroups.find((g) => g.id === id)!;
const displayName = (p: Product) => p.name.replace(" (TMM)", "");

/* ------------------------------------------------------------------ */
/* Hero: the journey drawn as a path, with each step's logos around it  */
/* ------------------------------------------------------------------ */

const STOPS: { id: GroupId; x: number; y: number; name: string }[] = [
  { id: "share", x: 14, y: 70, name: "Share" },
  { id: "walk", x: 50, y: 36, name: "Walk" },
  { id: "grow", x: 86, y: 62, name: "Grow" },
];

/** The route through the three stops, in the map's 600 × 500 space. */
const ROUTE = "M84 350 C 160 350, 200 180, 300 180 S 440 310, 516 310";

/** Logo bubbles placed around each stop (percent of the map). */
const BUBBLES: { name: string; x: number; y: number; s: number }[] = [
  { name: "Tesfa", x: 9, y: 44, s: 60 },
  { name: "Gemenaye", x: 25, y: 47, s: 56 },
  { name: "HabeshaStudent", x: 34, y: 84, s: 48 },
  { name: "The Mentor Ministry (TMM)", x: 38, y: 12, s: 60 },
  { name: "Turumba", x: 63, y: 14, s: 56 },
  { name: "Melhik Podcast", x: 74, y: 36, s: 58 },
  { name: "Addis Hiwot", x: 92, y: 34, s: 54 },
  { name: "Hulentenawi", x: 82, y: 90, s: 56 },
];

export function ProductsHero() {
  const count = productGroups.reduce((n, g) => n + g.items.length, 0);
  return (
    <section className="overflow-hidden">
      <style>{HERO_CSS}</style>
      <Container className="grid grid-cols-1 items-center gap-12 pt-10 pb-16 sm:pt-16 lg:grid-cols-12 lg:gap-8 lg:pb-24">
        <div className="lg:col-span-6">
          <p className="pr-rise text-sm font-semibold tracking-[0.14em] text-primary/80 uppercase" style={{ "--i": 0 } as React.CSSProperties}>
            Products
          </p>
          <h1 className="mt-5 text-5xl leading-[1.02] font-medium sm:text-6xl xl:text-7xl">
            <span className="pr-line" style={{ "--i": 0 } as React.CSSProperties}>
              <span>Every platform,</span>
            </span>
            <span className="pr-line text-primary" style={{ "--i": 1 } as React.CSSProperties}>
              <span>one journey.</span>
            </span>
          </h1>
          <p className="pr-rise mt-6 max-w-md text-lg text-muted-foreground" style={{ "--i": 1 } as React.CSSProperties}>
            {count} platforms, from a first question about God to a growing faith.
          </p>
          <a
            href="#journey"
            className="pr-rise group mt-9 inline-flex h-12 items-center gap-2 rounded-full bg-primary pr-5 pl-6 font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
            style={{ "--i": 2 } as React.CSSProperties}
          >
            Start the journey
            <ArrowDown className="size-4 transition-transform duration-300 group-hover:translate-y-0.5" aria-hidden />
          </a>
        </div>

        {/* the journey map */}
        <div className="relative aspect-[6/5] w-full lg:col-span-6" aria-hidden>
          {/* the dashed route, revealed by a mask that draws along it */}
          <svg viewBox="0 0 600 500" className="absolute inset-0 size-full overflow-visible">
            <defs>
              <mask id="pr-route" maskUnits="userSpaceOnUse">
                <path d={ROUTE} fill="none" stroke="white" strokeWidth="10" pathLength={100} className="pr-path" />
              </mask>
            </defs>
            <path d={ROUTE} fill="none" stroke="currentColor" strokeWidth="2" strokeDasharray="6 8" strokeLinecap="round" mask="url(#pr-route)" className="text-primary/45" />
          </svg>
          {STOPS.map((s, i) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              tabIndex={-1}
              className="pr-stop absolute flex -translate-x-1/2 -translate-y-1/2 flex-col items-center"
              style={{ left: `${s.x}%`, top: `${s.y}%`, "--i": i } as React.CSSProperties}
            >
              <span className={cn("grid size-14 place-items-center rounded-full text-lg font-semibold sm:size-16", TONE[s.id].band, TONE[s.id].ink)}>
                0{i + 1}
              </span>
              <span className="mt-2 text-sm font-semibold tracking-[0.14em] uppercase">{s.name}</span>
            </a>
          ))}
          {BUBBLES.map((b, i) => {
            const logo = productLogos[b.name];
            return (
              <span
                key={b.name}
                className="pr-bubble absolute grid place-items-center rounded-full bg-white p-2 ring-1 ring-foreground/10"
                style={{ left: `${b.x}%`, top: `${b.y}%`, width: b.s, height: b.s, "--i": i } as React.CSSProperties}
              >
                {logo && <Image src={logo} alt="" sizes="64px" className="size-full object-contain" />}
              </span>
            );
          })}
        </div>
      </Container>
    </section>
  );
}

const HERO_CSS = `
@keyframes pr-line { from { transform: translateY(110%); } to { transform: none; } }
@keyframes pr-rise { from { opacity: 0; transform: translateY(14px); } to { opacity: 1; transform: none; } }
@keyframes pr-draw { from { stroke-dashoffset: 100; } to { stroke-dashoffset: 0; } }
@keyframes pr-pop { 0% { opacity: 0; scale: 0.3; } 70% { opacity: 1; scale: 1.12; } 100% { opacity: 1; scale: 1; } }
@keyframes pr-float { 0%, 100% { translate: -50% -50%; } 50% { translate: -50% calc(-50% - 6px); } }
.pr-line { display: block; padding-bottom: 0.1em; margin-bottom: -0.1em; clip-path: inset(-0.6em -0.6em 0 -0.6em); }
.pr-line > span { display: block; }
.pr-bubble { translate: -50% -50%; transform: none; }
@media (prefers-reduced-motion: no-preference) {
  html[data-loaded] .pr-line > span { animation: pr-line 1s cubic-bezier(0.22, 1, 0.36, 1) both; animation-delay: calc(0.15s + var(--i, 0) * 0.12s); }
  html[data-loaded] .pr-rise { animation: pr-rise 0.8s cubic-bezier(0.22, 1, 0.36, 1) both; animation-delay: calc(0.3s + var(--i, 0) * 0.25s); }
  .pr-path { stroke-dasharray: 100; stroke-dashoffset: 0; }
  html[data-loaded] .pr-path { animation: pr-draw 1.6s cubic-bezier(0.65, 0, 0.35, 1) 0.3s both; }
  html[data-loaded] .pr-stop { animation: pr-pop 0.6s cubic-bezier(0.34, 1.56, 0.64, 1) both; animation-delay: calc(0.4s + var(--i) * 0.5s); }
  html[data-loaded] .pr-bubble {
    animation: pr-pop 0.6s cubic-bezier(0.34, 1.56, 0.64, 1) both, pr-float 4s ease-in-out infinite;
    animation-delay: calc(0.9s + var(--i) * 0.12s), calc(1.8s + var(--i) * 0.3s);
  }
}
`;

/* ------------------------------------------------------------------ */
/* Index: the four parts of the page in one joined band                */
/* ------------------------------------------------------------------ */

export function ProductsIndex() {
  const [ref, shown] = useInView<HTMLOListElement>();
  return (
    <Container id="journey" className="scroll-mt-24 pb-20 sm:pb-28">
      <ol ref={ref} className="grid grid-cols-2 overflow-hidden rounded-md bg-muted lg:grid-cols-4">
        {ORDER.map((id, i) => {
          const g = group(id);
          return (
            <li key={id} className={cn(i % 2 === 1 && "border-l border-foreground/10", i >= 2 && "border-t border-foreground/10 lg:border-t-0", i === 2 && "lg:border-l")}>
              <Rise show={shown} delay={i * 100}>
                <a href={`#${id}`} className="group flex h-full flex-col p-6 transition-colors hover:bg-[#ececec] sm:p-7">
                  <span className="flex items-center gap-2.5">
                    <span aria-hidden className={cn("size-3 rounded-full", TONE[id].dot)} />
                    <span className="text-sm font-semibold tracking-[0.14em] text-foreground/70 uppercase">{TONE[id].label}</span>
                  </span>
                  <span className="mt-5 text-2xl leading-tight font-semibold sm:text-3xl">{g.homeTitle}</span>
                  <span className="mt-2 flex items-center justify-between text-sm text-muted-foreground">
                    {g.items.length} {g.items.length === 1 ? "platform" : "platforms"}
                    <ArrowDown className="size-4 text-primary transition-transform duration-300 group-hover:translate-y-0.5" aria-hidden />
                  </span>
                </a>
              </Rise>
            </li>
          );
        })}
      </ol>
    </Container>
  );
}

/* ------------------------------------------------------------------ */
/* A group: a full-width colour band, big number left, cards right      */
/* ------------------------------------------------------------------ */

export function ProductGroupBand({ id, index }: { id: GroupId; index: number }) {
  const g: ProductGroup = group(id);
  const tone = TONE[id];
  const [ref, shown] = useInView<HTMLDivElement>();
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={cn("scroll-mt-16 py-20 sm:py-28", tone.band, tone.pattern, tone.ink)}>
      <Container>
        <div ref={ref} className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <p className="text-[clamp(5rem,12vw,9rem)] leading-[0.8] font-medium tracking-[-0.05em] tabular-nums" aria-hidden>
                <MaskWords text={id === "equip" ? "04" : `0${index + 1}`} show={shown} />
              </p>
              <p className={cn("mt-6 text-sm font-semibold tracking-[0.14em] uppercase", tone.soft)}>{tone.label}</p>
              <h2 id={`${id}-title`} className="mt-3 text-4xl leading-[1.02] font-medium sm:text-5xl">
                {g.homeTitle}
              </h2>
              <p className={cn("mt-4 max-w-sm text-lg", tone.soft)}>{g.intro}</p>
            </div>
          </div>

          <ul className="grid grid-cols-1 self-start overflow-hidden rounded-md bg-white text-foreground sm:grid-cols-2 lg:col-span-8">
            {g.items.map((p, i) => (
              <li
                key={p.name}
                id={productSlug(p)}
                className={cn(
                  "scroll-mt-28 border-foreground/10",
                  i > 0 && "border-t",
                  i === 1 && "sm:border-t-0",
                  i % 2 === 1 && "sm:border-l",
                  // the last card spans both columns when the count is odd
                  i === g.items.length - 1 && g.items.length % 2 === 1 && "sm:col-span-2",
                )}
              >
                <Rise show={shown} delay={150 + i * 90} className="h-full">
                  <ProductCard product={p} />
                </Rise>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}

function ProductCard({ product: p }: { product: Product }) {
  const logo = productLogos[p.name];
  const Icon = FALLBACK[p.name];
  const name = displayName(p);
  return (
    <article className="group flex h-full flex-col p-7 transition-colors duration-300 hover:bg-[#fafafa] sm:p-8 [li:target_&]:bg-accent/15">
      <div className="flex items-start justify-between gap-4">
        <span className="grid size-16 shrink-0 place-items-center overflow-hidden rounded-md bg-muted p-2 transition-transform duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:-rotate-6 group-hover:scale-110">
          {logo ? (
            <Image src={logo} alt="" sizes="64px" className="size-full object-contain" />
          ) : Icon ? (
            <Icon className="size-8 text-primary" aria-hidden />
          ) : (
            <span className="text-lg font-bold text-primary">{name.slice(0, 2)}</span>
          )}
        </span>
        {p.status !== "Live" && (
          <span className="rounded-full bg-accent px-3 py-1 text-xs font-semibold text-foreground">{p.status}</span>
        )}
      </div>
      <h3 className="mt-6 text-2xl leading-tight font-semibold sm:text-3xl">
        {name}
        {p.localName && (
          <span lang="am" className="ml-2 text-lg font-medium text-muted-foreground">
            {p.localName}
          </span>
        )}
      </h3>
      <p className="mt-1.5 font-semibold text-primary">{p.tagline}</p>
      <p className="mt-3 leading-relaxed text-muted-foreground">{p.description}</p>
      <div className="mt-auto flex flex-wrap items-center gap-x-4 gap-y-2 pt-6">
        {p.language && <span className="text-sm text-muted-foreground">{p.language}</span>}
        {p.href && (
          <a
            href={p.href}
            target="_blank"
            rel="noreferrer"
            className="ml-auto inline-flex h-10 items-center gap-1.5 rounded-full bg-primary px-4 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Visit <ArrowUpRight className="size-4" aria-hidden />
            <span className="sr-only">{name} (opens in a new tab)</span>
          </a>
        )}
      </div>
    </article>
  );
}

/** Every group band, in journey order. */
export function ProductGroupBands() {
  return (
    <>
      {ORDER.map((id, i) => (
        <ProductGroupBand key={id} id={id} index={i} />
      ))}
    </>
  );
}
