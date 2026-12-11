"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, OneFingerSelectHandGesture } from "iconoir-react";
import type { Partnership } from "@/content/partnerships";
import { cn } from "@/lib/utils";
import gcmeMark from "@/assets/images/brand/gcme-mark-blue.png";
import { photos } from "@/content/media";
import { partnerLogos } from "@/content/partnerships";

const MASK_MS = 900;
const EASE = "cubic-bezier(0.76, 0, 0.24, 1)";
/** corner radius of the three cards (drawn as a smooth squircle where supported) */
const CARD_RADIUS = 6;
const ENTER_MS = 1300;
const ENTER_STAGGER = 120;
const ENTER_EASE = "cubic-bezier(0.16, 1, 0.3, 1)";

type Box = { top: number; left: number; w: number; h: number };

/**
 * Homepage partnership section. A full photo under a dark overlay, the text on
 * the left, and the three campaigns as small cards in the bottom-right corner
 * (when the section scrolls into view they travel in from beyond the right
 * edge, one after another, each photo settling into its frame). Clicking a
 * card grows its image out of the card to fill the section (a clip-path mask)
 * and shows that campaign's details on the left. Clicking another card grows
 * the new image out over the open one, which simply stays put underneath and
 * is then dropped. Clicking the open card again, Close or Escape shrinks it back.
 */
export function PartnershipShowcase({
  items,
  variant = "section",
}: {
  items: Partnership[];
  /** "page": the top of /partnerships (h1, runs up under the navbar). "section": a homepage section. */
  variant?: "section" | "page";
}) {
  const inPage = variant === "page";
  const sectionRef = useRef<HTMLElement>(null);
  const rowRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const [size, setSize] = useState({ w: 0, h: 0 });
  // a tapping hand on the first card says the cards open; it goes once one is opened
  const [tried, setTried] = useState(false);
  const [boxes, setBoxes] = useState<Box[]>([]);
  const [shown, setShown] = useState(false);
  const [active, setActive] = useState<number | null>(null);
  const [closing, setClosing] = useState<number | null>(null);
  /** the previously open campaign, held full-size under the one growing over it */
  const [under, setUnder] = useState<number | null>(null);
  const [reduce, setReduce] = useState(false);

  // where each card sits inside the section (offsets ignore the slide-in transform)
  useLayoutEffect(() => {
    const section = sectionRef.current;
    const row = rowRef.current;
    if (!section || !row) return;
    const measure = () => {
      setSize({ w: section.clientWidth, h: section.clientHeight });
      setBoxes(
        cardRefs.current.map((c) =>
          c
            ? { top: row.offsetTop + c.offsetTop, left: row.offsetLeft + c.offsetLeft, w: c.offsetWidth, h: c.offsetHeight }
            : { top: 0, left: 0, w: 0, h: 0 },
        ),
      );
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(section);
    return () => ro.disconnect();
  }, []);

  // cards slide in when the section comes into view
  useEffect(() => {
    setReduce(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    const el = sectionRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { threshold: 0.3 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const choose = (i: number | null) => {
    setTried(true);
    if (i === active) i = null;
    const prev = active;
    if (prev !== null) {
      if (i === null) {
        // closing: the open image shrinks back into its card
        setClosing(prev);
        setTimeout(() => setClosing((c) => (c === prev ? null : c)), MASK_MS);
      } else {
        // switching: the new image grows over the old one, which stays full-size
        // underneath until it is covered and then drops away unseen
        setUnder(prev);
        setTimeout(() => setUnder((u) => (u === prev ? null : u)), MASK_MS);
      }
    }
    setActive(i);
  };

  useEffect(() => {
    if (active === null) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && choose(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  const clipOf = (i: number) => {
    const b = boxes[i];
    if (i === active || i === under || !b) return "inset(0px 0px 0px 0px round 0px)";
    const right = size.w - (b.left + b.w);
    const bottom = size.h - (b.top + b.h);
    return `inset(${b.top}px ${right}px ${bottom}px ${b.left}px round ${CARD_RADIUS}px)`;
  };

  const Heading = inPage ? "h1" : "h2";
  const current = active === null ? null : items[active];

  return (
    <section
      ref={sectionRef}
      data-hide-header
      aria-labelledby="partnership-showcase-title"
      className={cn("relative isolate min-h-[46rem] overflow-hidden bg-[#0a0a0a] text-white xl:h-svh xl:min-h-[44rem]", inPage && "-mt-[var(--header-h)]")}
    >
      {/* Base photo */}
      <Image src={photos.walkingCrowd.src} alt="" fill sizes="100vw" placeholder="blur" className="-z-30 object-cover" />

      {/* One full-size layer per campaign, masked down to its card until opened */}
      {items.map((p, i) => {
        const visible = i === active || i === under || i === closing;
        return (
          <div
            key={p.slug}
            aria-hidden
            className="absolute inset-0 -z-20"
            style={{
              zIndex: i === active ? -18 : i === under || i === closing ? -19 : -20,
              opacity: visible ? 1 : 0,
              clipPath: clipOf(i),
              WebkitClipPath: clipOf(i),
              transition: reduce ? "none" : `clip-path ${MASK_MS}ms ${EASE}, -webkit-clip-path ${MASK_MS}ms ${EASE}`,
            }}
          >
            {/* open: a white page with the campaign's image on the right, fading into
                the white on its left. A tall poster stands whole at full height; a wide
                photo fills the right part; a small image keeps a size it can show sharply. */}
            <div className="absolute inset-0 bg-white" />
            <div
              className="absolute inset-y-0 right-0 my-auto max-w-full"
              style={{
                aspectRatio: isWide(p) ? undefined : `${p.image.src.width} / ${p.image.src.height}`,
                width: isWide(p) ? "58%" : undefined,
                height: isWide(p) ? "100%" : `min(100%, ${Math.round(p.image.src.height * 1.4)}px)`,
                maskImage: `linear-gradient(to right, transparent, #000 ${isWide(p) ? 50 : 40}%)`,
                WebkitMaskImage: `linear-gradient(to right, transparent, #000 ${isWide(p) ? 50 : 40}%)`,
              }}
            >
              <Image src={p.image.src} alt="" fill sizes="(min-width: 1280px) 62vw, 100vw" placeholder="blur" className="object-cover" />
            </div>
          </div>
        );
      })}

      {/* Overlay: a light even tint so the photo stays visible */}
      <div aria-hidden className={cn("absolute inset-0 -z-10 transition-colors duration-700", current ? "bg-transparent" : "bg-black/40")} />

      {/* Left: the section intro, or the open campaign */}
      <div className={cn("mx-auto flex h-full max-w-[1920px] px-5 pt-20 pb-60 sm:px-10 sm:pb-80 lg:px-20 lg:pb-96 xl:items-center xl:py-24", inPage && "pt-[calc(var(--header-h)+4rem)] xl:pt-[calc(var(--header-h)+2rem)]")}>
        <div
          key={current?.slug ?? "intro"}
          className={cn(
            "ps-rise",
            current
              ? "w-full max-w-[30rem] text-foreground wide:max-w-[32rem] 2xl:max-w-[36rem] 3xl:max-w-[44rem]"
              : "max-w-3xl",
          )}
        >
          {current ? (
            <>
              <div className="flex flex-wrap gap-1.5">
                <span className="inline-flex h-6 items-center rounded-full px-3 text-[0.7rem] leading-none font-semibold tracking-[0.08em] uppercase backdrop-blur-sm bg-accent/90 text-foreground">
                  {current.tag}
                </span>
                <span className="inline-flex h-6 items-center rounded-full px-3 text-[0.7rem] leading-none font-semibold tracking-[0.08em] uppercase bg-muted text-foreground">
                  {current.period}
                </span>
              </div>
              <h3 className="mt-6 text-4xl leading-[0.95] font-bold tracking-[-0.04em] sm:text-6xl wide:text-7xl 3xl:text-8xl">{current.title}</h3>
              {current.localName && (
                <p lang="am" className="mt-3 text-xl font-semibold text-[#a8461f] sm:text-2xl">
                  {current.localName}
                </p>
              )}
              <p className="mt-6 text-base leading-relaxed text-muted-foreground sm:text-lg">{current.summary}</p>
              <dl className="mt-9 grid grid-cols-2 gap-x-8 gap-y-7 border-t border-foreground/10 pt-7">
                {current.results.slice(0, 4).map((r) => (
                  <div key={r.label} className="flex flex-col-reverse justify-end">
                    <dt className="mt-1.5 text-sm leading-snug text-muted-foreground">{r.label}</dt>
                    <dd className="text-4xl leading-none font-bold tracking-[-0.03em] text-primary tabular-nums sm:text-5xl 3xl:text-6xl">{r.value}</dd>
                  </div>
                ))}
              </dl>
              {/* the partnership: our logo beside each partner church's */}
              <div className="mt-9 flex items-center gap-2.5">
                <span title="Great Commission Ministry Ethiopia" className="grid size-11 place-items-center rounded-full bg-white p-2.5 ring-1 ring-foreground/10">
                  <Image src={gcmeMark} alt="Great Commission Ministry Ethiopia" className="h-full w-auto" sizes="24px" />
                </span>
                <span aria-hidden className="text-sm text-muted-foreground">×</span>
                {current.partners.slice(0, 2).map((name) => (
                  <PartnerMark key={name} name={name} />
                ))}
              </div>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  href={`/impact/${current.slug}`}
                  className="inline-flex h-11 items-center gap-2 rounded-full bg-primary px-5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
                >
                  Read the full story <ArrowRight className="size-4" aria-hidden />
                </Link>
                <button
                  type="button"
                  onClick={() => choose(null)}
                  className="px-2 text-sm font-semibold text-foreground/75 underline-offset-4 transition-colors hover:text-foreground hover:underline"
                >
                  Close
                </button>
              </div>
            </>
          ) : (
            <>
              <p className="text-sm font-semibold tracking-[0.14em] text-accent uppercase">{inPage ? "Partnerships" : "In partnership"}</p>
              <Heading
                id="partnership-showcase-title"
                className="mt-5 text-[2.75rem] leading-[1] font-semibold tracking-[-0.03em] sm:text-6xl lg:text-7xl xl:text-[5.5rem]"
              >
                Digital mission campaigns, built with the Church
              </Heading>
              <p className="mt-7 max-w-xl text-lg leading-relaxed text-white/90 sm:text-xl xl:max-w-lg">
                We train a church&apos;s own people, then run the campaign with them, online and in their city. Three
                churches, three cities, one gospel.
              </p>
              <p className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-white/80">
                Choose a campaign <ArrowRight className="size-4 animate-pulse" aria-hidden />
              </p>
            </>
          )}
        </div>
        {/* keeps the heading id present for the section label when a campaign is open */}
        {current && (
          <Heading id="partnership-showcase-title" className="sr-only">
            Digital mission campaigns, built with the Church
          </Heading>
        )}
      </div>

      {/* Bottom right: the three campaign cards */}
      <div
        ref={rowRef}
        className="absolute inset-x-5 bottom-6 grid grid-cols-3 gap-2.5 sm:inset-x-auto sm:right-10 sm:bottom-10 sm:flex sm:gap-3 lg:right-20 lg:bottom-14 xl:gap-4"
      >
        {items.map((p, i) => {
          const isActive = i === active;
          const delay = i * ENTER_STAGGER;
          const entered = shown || reduce;
          return (
            <button
              key={p.slug}
              ref={(el) => {
                cardRefs.current[i] = el;
              }}
              type="button"
              onClick={() => choose(i)}
              aria-pressed={isActive}
              aria-label={`${isActive ? "Close" : "Open"} ${p.title}`}
              className={cn(
                "smooth-corners group relative aspect-[3/4] w-full cursor-pointer overflow-hidden text-left outline-none",
                "sm:aspect-auto sm:h-64 sm:w-44 lg:h-72 lg:w-52 xl:h-64 xl:w-48 wide:h-80 wide:w-60 2xl:h-[21rem] 2xl:w-64 3xl:h-[26rem] 3xl:w-80",
                "shadow-[0_24px_48px_-24px_rgb(0_0_0/0.6)]",
              )}
              style={{
                borderRadius: CARD_RADIUS,
                // the whole card travels in from beyond the right edge
                transform: entered ? "none" : "translateX(100vw)",
                transition: reduce
                  ? "none"
                  : `transform ${ENTER_MS}ms ${ENTER_EASE} ${delay}ms`,
              }}
            >
              {/* the photo slides into its frame a beat behind the card */}
              <span
                aria-hidden
                className="absolute inset-0"
                style={{
                  transform: entered ? "none" : "translateX(45%) scale(1.2)",
                  transition: reduce ? "none" : `transform ${ENTER_MS + 300}ms ${ENTER_EASE} ${delay + 120}ms`,
                }}
              >
                <Image
                  src={p.image.src}
                  alt=""
                  fill
                  sizes="(min-width: 1800px) 320px, 256px"
                  placeholder="blur"
                  className="object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06]"
                />
              </span>
              <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-black/5" />
              <span className="absolute inset-x-3.5 bottom-3.5 sm:inset-x-5 sm:bottom-5">
                <span className="block text-sm leading-tight font-semibold sm:text-lg">{p.title}</span>
                <span className="mt-1 block text-xs text-white/75 sm:text-sm">{p.kicker.split("·").pop()?.trim()}</span>
              </span>
              {i === 0 && !tried && active === null && entered && (
                <span aria-hidden className="ps-hint pointer-events-none absolute top-3 right-3 grid size-10 place-items-center rounded-full bg-white text-foreground shadow-lg sm:top-4 sm:right-4 sm:size-12">
                  <OneFingerSelectHandGesture className="size-5 sm:size-6" />
                </span>
              )}
              {/* open / keyboard-focus outline */}
              <span
                aria-hidden
                className={cn(
                  "smooth-corners pointer-events-none absolute inset-0 ring-inset group-focus-visible:ring-2 group-focus-visible:ring-white",
                  isActive && "ring-[1.5px] ring-white",
                )}
                style={{ borderRadius: CARD_RADIUS }}
              />
            </button>
          );
        })}
      </div>

      <style>{`
        .ps-rise { animation: ps-rise 700ms cubic-bezier(0.22, 1, 0.36, 1) ${MASK_MS * 0.35}ms both; }
        @keyframes ps-rise { from { opacity: 0; transform: translateY(18px) } to { opacity: 1; transform: none } }
        .ps-hint { animation: ps-tap 1.6s ease-in-out ${ENTER_MS + 400}ms infinite both; }
        .ps-hint::after { content: ""; position: absolute; inset: 0; border-radius: 9999px; border: 2px solid white; animation: ps-ring 1.6s ease-out ${ENTER_MS + 400}ms infinite; opacity: 0; }
        @keyframes ps-tap { 0%, 100% { transform: none } 30% { transform: scale(0.86) } 45% { transform: none } }
        @keyframes ps-ring { 0%, 25% { opacity: 0; transform: scale(1) } 35% { opacity: 0.9 } 100% { opacity: 0; transform: scale(1.8) } }
        @media (prefers-reduced-motion: reduce) { .ps-rise, .ps-hint, .ps-hint::after { animation: none } }
      `}</style>
    </section>
  );
}

/** A wide photo fills the right part of the screen when open; a poster or square stands whole. */
const isWide = (p: Partnership) => p.image.src.width > p.image.src.height;

/**
 * A partner church's logo. Until a church sends its logo we show its initials
 * in a round badge (named in full for screen readers and on hover).
 */
function PartnerMark({ name }: { name: string }) {
  const logo = partnerLogos[name];
  if (logo)
    return (
      <span title={name} className="grid size-11 place-items-center overflow-hidden rounded-full bg-white p-0.5 ring-1 ring-foreground/10">
        <Image src={logo} alt={name} className="size-full rounded-full object-cover" sizes="44px" />
      </span>
    );
  const initials = name
    .split(/\s+/)
    .filter((w) => !/^(church|of|and|the)$/i.test(w))
    .map((w) => w[0])
    .join("")
    .slice(0, 4);
  return (
    <span
      role="img"
      aria-label={name}
      title={name}
      className="grid size-11 place-items-center rounded-full bg-muted text-[0.65rem] font-bold tracking-wide text-foreground"
    >
      {initials}
    </span>
  );
}
