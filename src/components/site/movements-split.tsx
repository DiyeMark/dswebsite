"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "iconoir-react";
import { movements } from "@/content/movements";
import { cn } from "@/lib/utils";
import { CountUp, MaskWords, Rise } from "./motion";

/** The line pattern for a panel colour (globals.css): one per brand colour; the lighter navy uses navy's. */
const PATTERNS: Record<string, string> = {
  "#12355b": "var(--pattern-navy)",
  "#1e4174": "var(--pattern-navy)",
  "#e3a92b": "var(--pattern-gold)",
  "#a8461f": "var(--pattern-terracotta)",
  "#2f6b4f": "var(--pattern-green)",
};
const patternOf = (color: string) => PATTERNS[color.toLowerCase()] ?? "none";

const EASE = "cubic-bezier(0.65, 0, 0.35, 1)";

/**
 * Movements, split in two. The words scroll on the left, one movement at a
 * time; the right half stays put, a full-height panel in that movement's
 * colour with its photo in the middle. As the next movement scrolls in, the
 * panel's colour changes and the new photo wipes up over the old one.
 * On phones each movement simply shows its photo above its words.
 */
export function MovementsSplit() {
  const [active, setActive] = useState(0);
  const blocks = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.index));
        }
      },
      // the movement crossing the middle of the screen is the active one
      { rootMargin: "-50% 0px -50% 0px" },
    );
    blocks.current.forEach((b) => b && io.observe(b));
    return () => io.disconnect();
  }, []);

  return (
    <section aria-labelledby="movements-title" className="relative">
      <div className="grid lg:grid-cols-2">
        {/* Left: a small heading that stays in view, then one block per movement */}
        <div className="px-5 sm:px-10 lg:pr-16 lg:pl-20">
          <header className="z-10 -mx-5 flex items-baseline gap-3 bg-background px-5 pt-24 pb-4 sm:-mx-10 sm:px-10 sm:pt-32 lg:sticky lg:top-[var(--header-h)] lg:-mr-16 lg:-ml-20 lg:pt-4 lg:pr-16 lg:pl-20">
            <p className="text-sm font-semibold tracking-[0.14em] text-primary/80 uppercase">Movements</p>
            <span aria-hidden className="text-sm text-muted-foreground">·</span>
            <h2 id="movements-title" className="text-sm font-medium tracking-normal text-muted-foreground">
              People, not just platforms
            </h2>
          </header>

          {movements.map((m, i) => {
            const on = i === active;
            return (
              <article
                key={m.title}
                ref={(el) => {
                  blocks.current[i] = el;
                }}
                data-index={i}
                data-on={on}
                className="group/m flex flex-col justify-center py-14 lg:min-h-svh lg:py-20"
              >
                {/* phones: the photo sits above the words, on its colour and that colour's pattern */}
                <div className="relative isolate mb-8 overflow-hidden rounded-md lg:hidden" style={{ backgroundColor: m.color }}>
                  <span aria-hidden className="pattern-layer" style={{ "--pattern": patternOf(m.color), opacity: "var(--pattern-opacity)" } as React.CSSProperties} />
                  <div className="relative mx-auto my-8 aspect-[4/5] w-3/4 overflow-hidden rounded-md">
                    <Image src={m.photo.src} alt={m.photo.alt} fill sizes="75vw" placeholder="blur" className="object-cover" />
                  </div>
                </div>

                <Rise show={on} delay={0} fromLg>
                  <p className="text-sm font-semibold tracking-[0.14em] uppercase" style={{ color: inkOf(m.color) }}>
                    {m.caption}
                  </p>
                </Rise>

                {/* the title rises word by word from behind a mask */}
                <h3 className="mt-4 text-4xl leading-[1.05] font-semibold sm:text-5xl xl:text-6xl">
                  <MaskWords text={m.title} show={on} delay={120} fromLg />
                </h3>

                <Rise show={on} delay={320} fromLg>
                  <p className="mt-5 max-w-lg text-lg leading-relaxed text-muted-foreground">{m.text}</p>
                </Rise>

                {/* figures: big coloured numbers that count up, on lines that draw in */}
                <dl className="mt-8 grid max-w-xl grid-cols-[max-content_1fr] items-baseline gap-x-6">
                  {m.figures.map((f, k) => (
                    <div key={f.label} className="relative col-span-2 grid grid-cols-subgrid items-baseline py-4">
                      <span
                        aria-hidden
                        className="absolute inset-x-0 top-0 h-px origin-left bg-foreground/12 transition-transform duration-[900ms] ease-[cubic-bezier(0.65,0,0.35,1)] lg:scale-x-0 lg:group-data-[on=true]/m:scale-x-100"
                        style={{ transitionDelay: on ? `${380 + k * 110}ms` : "0ms" }}
                      />
                      <dt className="sr-only">{f.label}</dt>
                      <dd
                        className="text-4xl leading-none font-semibold tracking-[-0.03em] tabular-nums sm:text-5xl xl:text-6xl"
                        style={{ color: inkOf(m.color) }}
                      >
                        <CountUp value={f.value} run={on} delay={450 + k * 110} fromLg />
                      </dd>
                      <dd className="text-sm text-muted-foreground sm:text-base">
                        <Rise show={on} delay={520 + k * 110} fromLg>
                          {f.label}
                        </Rise>
                      </dd>
                    </div>
                  ))}
                </dl>

                {m.href && (
                  <Rise show={on} delay={800} fromLg>
                    <Link href={m.href} className="mt-7 inline-flex items-center gap-1.5 font-medium text-primary hover:underline">
                      See more <ArrowRight className="size-4" aria-hidden />
                    </Link>
                  </Rise>
                )}
              </article>
            );
          })}
          <div className="h-16 lg:h-24" />
        </div>

        {/* Right: the panel that stays in view (wide screens only) */}
        <div className="hidden lg:block">
          <div
            className="sticky top-0 isolate grid h-svh place-items-center overflow-hidden transition-colors duration-700"
            style={{ backgroundColor: movements[active].color, transitionTimingFunction: EASE }}
          >
            {/* each colour's line pattern, crossfading with the colour */}
            {movements.map((m, i) => (
              <span
                key={`p${m.title}`}
                aria-hidden
                className="pattern-layer transition-opacity duration-700"
                style={
                  {
                    "--pattern": patternOf(m.color),
                    opacity: i === active ? "var(--pattern-opacity)" : 0,
                    transitionTimingFunction: EASE,
                  } as React.CSSProperties
                }
              />
            ))}
            <div className="relative aspect-[4/5] w-[min(62%,30rem)] overflow-hidden rounded-md">
              {movements.map((m, i) => (
                <div
                  key={m.title}
                  aria-hidden={i !== active}
                  className="absolute inset-0"
                  style={{
                    // the active photo wipes up over the ones before it
                    clipPath: i <= active ? "inset(0 0 0 0)" : "inset(100% 0 0 0)",
                    zIndex: i,
                    transition: `clip-path 900ms ${EASE}`,
                  }}
                >
                  <Image
                    src={m.photo.src}
                    alt={i === active ? m.photo.alt : ""}
                    fill
                    sizes="480px"
                    loading="eager"
                    placeholder="blur"
                    className="object-cover transition-transform duration-[1200ms]"
                    style={{ transform: i === active ? "scale(1)" : "scale(1.08)", transitionTimingFunction: EASE }}
                  />
                </div>
              ))}
            </div>
            {/* which movement, out of how many */}
            <p
              className={cn(
                "absolute bottom-8 left-1/2 -translate-x-1/2 text-sm font-medium tabular-nums transition-colors duration-700",
                isLight(movements[active].color) ? "text-foreground/80" : "text-white/85",
              )}
            >
              {String(active + 1).padStart(2, "0")} / {String(movements.length).padStart(2, "0")}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

/** True for light panel colours (such as the brand gold), which need dark text. */
function isLight(hex: string) {
  const n = parseInt(hex.slice(1), 16);
  const [r, g, b] = [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  return 0.299 * r + 0.587 * g + 0.114 * b > 150;
}

/** Text colour for a movement: its panel colour, darkened when too light to read on white. */
function inkOf(hex: string) {
  return isLight(hex) ? "#a87508" : hex;
}
