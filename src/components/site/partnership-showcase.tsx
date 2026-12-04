"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "iconoir-react";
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
            <Image src={p.image.src} alt="" fill sizes="100vw" placeholder="blur" className="object-cover" />
          </div>
        );
      })}

      {/* Overlay: a light even tint so the photo stays visible */}
      <div aria-hidden className={cn("absolute inset-0 -z-10 transition-colors duration-700", current ? "bg-black/30" : "bg-black/40")} />

      {/* Left: the section intro, or the open campaign */}
      <div className={cn("mx-auto flex h-full max-w-[1920px] px-5 pt-20 pb-60 sm:px-10 sm:pb-80 lg:px-20 lg:pb-96 xl:items-center xl:py-24", inPage && "pt-[calc(var(--header-h)+4rem)] xl:pt-[calc(var(--header-h)+2rem)]")}>
        <div
          key={current?.slug ?? "intro"}
          className={cn(
            "ps-rise",
            current
              ? "w-full max-w-[28rem] rounded-xl bg-black/15 p-7 backdrop-blur-[6px] sm:p-8"
              : "max-w-3xl",
          )}
        >
          {current ? (
            <>
              <div className="flex flex-wrap gap-1.5">
                <span className="inline-flex h-6 items-center rounded-full px-3 text-[0.7rem] leading-none font-semibold tracking-[0.08em] uppercase backdrop-blur-sm bg-accent/90 text-foreground">
                  {current.tag}
                </span>
                <span className="inline-flex h-6 items-center rounded-full px-3 text-[0.7rem] leading-none font-semibold tracking-[0.08em] uppercase backdrop-blur-sm bg-white/20 text-white">
                  {current.period}
                </span>
              </div>
              <h3 className="mt-6 text-3xl leading-[1.05] font-semibold tracking-[-0.03em] sm:text-4xl">{current.title}</h3>
              {current.localName && (
                <p lang="am" className="mt-2 text-lg font-medium text-white/85">
                  {current.localName}
                </p>
              )}
              <p className="mt-5 text-[0.95rem] leading-relaxed text-white/85">{current.summary}</p>
              <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-7">
                {current.results.slice(0, 4).map((r) => (
                  <div key={r.label} className="flex flex-col-reverse justify-end">
                    <dt className="mt-1 text-xs leading-snug text-white/75">{r.label}</dt>
                    <dd className="text-3xl leading-none font-semibold tracking-[-0.02em] tabular-nums sm:text-[2.5rem]">{r.value}</dd>
                  </div>
                ))}
              </dl>
              {/* the partnership: our logo beside each partner church's */}
              <div className="mt-9 flex items-center gap-2.5">
                <span title="Great Commission Ministry Ethiopia" className="grid size-11 place-items-center rounded-full bg-white p-2.5">
                  <Image src={gcmeMark} alt="Great Commission Ministry Ethiopia" className="h-full w-auto" sizes="24px" />
                </span>
                <span aria-hidden className="text-sm text-white/60">×</span>
                {current.partners.slice(0, 2).map((name) => (
                  <PartnerMark key={name} name={name} />
                ))}
              </div>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  href={`/impact/${current.slug}`}
                  className="inline-flex h-11 items-center gap-2 rounded-full bg-white px-5 text-sm font-semibold text-foreground transition-colors hover:bg-white/90"
                >
                  Read the full story <ArrowRight className="size-4" aria-hidden />
                </Link>
                <button
                  type="button"
                  onClick={() => choose(null)}
                  className="px-2 text-sm font-semibold text-white/85 underline-offset-4 transition-colors hover:text-white hover:underline"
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
        @media (prefers-reduced-motion: reduce) { .ps-rise { animation: none } }
      `}</style>
    </section>
  );
}

/**
 * A partner church's logo. Until a church sends its logo we show its initials
 * in a round badge (named in full for screen readers and on hover).
 */
function PartnerMark({ name }: { name: string }) {
  const logo = partnerLogos[name];
  if (logo)
    return (
      <span title={name} className="grid size-11 place-items-center overflow-hidden rounded-full bg-white p-0.5">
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
      className="grid size-11 place-items-center rounded-full bg-white/90 text-[0.65rem] font-bold tracking-wide text-foreground"
    >
      {initials}
    </span>
  );
}
