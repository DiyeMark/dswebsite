"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { Container } from "./container";
import { partnerOrgs } from "@/content/partnerships";

/** Columns at each width: phones, tablets (sm), desktop (lg). */
const COLS = [2, 3, 4] as const;
const BP = ["", "sm:", "lg:"] as const;

/**
 * Partnerships: a grid of logos divided by thin lines, with the section's
 * label above it. Logos are black and white and take their colour
 * (on a light grey cell) under the pointer, where the name also appears;
 * screen readers always get the name. Empty cells finish the last row so the
 * lines run to the edge. When the section scrolls into view the lines fade in
 * and the logos rise one after another. Partners and logos live in
 * `partnerOrgs` (src/content/partnerships.ts).
 */
export function PartnerLogos() {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return setShown(true);
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { rootMargin: "0px 0px -20% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const n = partnerOrgs.length;
  // empty cells that finish the last row, for each column count
  const fill = COLS.map((c) => (c - (n % c)) % c);
  const fillers = Array.from({ length: Math.max(...fill) }, (_, k) =>
    COLS.map((_, b) => `${BP[b]}${k < fill[b] ? "block" : "hidden"}`).join(" "),
  );

  return (
    <section aria-labelledby="partners-title" className="py-20 sm:py-28">
      <Container>
        <h2 id="partners-title" className="text-sm font-semibold tracking-[0.14em] text-primary/80 uppercase">
          Partnerships
        </h2>
        <div
          ref={ref}
          data-shown={shown}
          className="group/pl mt-8 grid grid-cols-2 border-t border-l border-foreground/10 transition-[border-color] duration-700 data-[shown=false]:border-transparent sm:grid-cols-3 lg:grid-cols-4"
        >
          <ul className="contents">
            {partnerOrgs.map((p, i) => (
              <li
                key={p.name}
                className={cn(CELL, "group relative grid place-items-center px-6 transition-colors duration-300 hover:bg-muted")}
                style={{ "--d": `${120 + i * 60}ms` } as React.CSSProperties}
              >
                <span className="flex h-full w-full items-center justify-center transition-[opacity,translate,filter] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-data-[shown=false]/pl:translate-y-6 group-data-[shown=false]/pl:opacity-0 motion-reduce:transition-none [transition-delay:var(--d)]">
                  {p.logo ? (
                    <Image
                      src={p.logo}
                      alt=""
                      sizes="(min-width: 1024px) 240px, 40vw"
                      className="max-h-16 w-auto max-w-[75%] object-contain grayscale transition-[filter] duration-300 group-hover:grayscale-0 sm:max-h-20 lg:max-h-24"
                    />
                  ) : (
                    <span
                      aria-hidden
                      className="grid size-16 place-items-center rounded-full bg-foreground text-xs font-bold tracking-wide text-background transition-colors duration-300 group-hover:bg-primary sm:size-20 lg:size-24 lg:text-sm"
                    >
                      {p.short}
                    </span>
                  )}
                </span>
                {/* hidden until hover; always read by screen readers */}
                <span className="absolute inset-x-3 bottom-3 text-center text-xs leading-snug font-medium text-muted-foreground opacity-0 transition-opacity duration-300 group-hover:opacity-100 motion-reduce:transition-none">
                  {p.name}
                </span>
              </li>
            ))}
          </ul>
          {fillers.map((vis, k) => (
            <div key={k} aria-hidden className={cn(CELL, vis)} />
          ))}
        </div>
      </Container>
    </section>
  );
}

/** A grid cell: its right and bottom lines (the grid draws the top and left ones). */
const CELL =
  "h-36 border-r border-b border-foreground/10 transition-[border-color] duration-700 group-data-[shown=false]/pl:border-transparent sm:h-44 lg:h-48";
