"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Container } from "./container";
import { partnerOrgs } from "@/content/partnerships";

/** The four corner marks drawn around a logo on hover: position and which two sides. */
const CORNERS = [
  "top-0 left-0 border-t-2 border-l-2 -translate-x-1.5 -translate-y-1.5",
  "top-0 right-0 border-t-2 border-r-2 translate-x-1.5 -translate-y-1.5",
  "bottom-0 left-0 border-b-2 border-l-2 -translate-x-1.5 translate-y-1.5",
  "bottom-0 right-0 border-b-2 border-r-2 translate-x-1.5 translate-y-1.5",
];

/**
 * Partnerships: the logos, in colour, in an open grid (no lines). Under the
 * pointer four 90° corner marks close in around the logo and its name
 * appears; screen readers always get the name. When the section scrolls into
 * view the logos rise one after another. The last row is centred. Partners and
 * logos live in `partnerOrgs` (src/content/partnerships.ts).
 */
export function PartnerLogos() {
  const ref = useRef<HTMLUListElement>(null);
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

  return (
    <section aria-labelledby="partners-title" className="py-20 sm:py-28">
      <Container>
        <h2 id="partners-title" className="text-sm font-semibold tracking-[0.14em] text-primary/80 uppercase">
          Partnerships
        </h2>
        <ul ref={ref} data-shown={shown} className="group/pl mt-8 flex flex-wrap justify-center">
          {partnerOrgs.map((p, i) => (
            <li
              key={p.name}
              className="group relative grid h-36 w-1/2 place-items-center px-6 sm:h-44 sm:w-1/3 lg:h-48 lg:w-1/4"
              style={{ "--d": `${120 + i * 60}ms` } as React.CSSProperties}
            >
              {/* corner marks, closing in on hover */}
              <span aria-hidden className="pointer-events-none absolute inset-3 sm:inset-4">
                {CORNERS.map((c) => (
                  <span
                    key={c}
                    className={`absolute size-4 border-primary opacity-0 transition-[opacity,translate] duration-300 ease-out group-hover:translate-x-0 group-hover:translate-y-0 group-hover:opacity-100 motion-reduce:transition-none ${c}`}
                  />
                ))}
              </span>
              <span className="flex h-full w-full items-center justify-center pb-5 transition-[opacity,translate] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] [transition-delay:var(--d)] group-data-[shown=false]/pl:translate-y-6 group-data-[shown=false]/pl:opacity-0 motion-reduce:transition-none">
                {p.logo ? (
                  <Image
                    src={p.logo}
                    alt=""
                    sizes="(min-width: 1024px) 240px, 40vw"
                    className="max-h-16 w-auto max-w-[75%] object-contain transition-transform duration-300 group-hover:scale-[1.04] sm:max-h-20 lg:max-h-24"
                  />
                ) : (
                  <span
                    aria-hidden
                    className="grid size-16 place-items-center rounded-full bg-primary text-xs font-bold tracking-wide text-primary-foreground sm:size-20 lg:size-24 lg:text-sm"
                  >
                    {p.short}
                  </span>
                )}
              </span>
              {/* hidden until hover; always read by screen readers */}
              <span className="absolute inset-x-6 bottom-5 text-center text-xs leading-snug font-medium text-muted-foreground opacity-0 transition-opacity duration-300 group-hover:opacity-100 motion-reduce:transition-none sm:bottom-6">
                {p.name}
              </span>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
