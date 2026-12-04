"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "iconoir-react";
import { audiences } from "@/content/work";
import { Container } from "./container";

const ENTER_MS = 1300;
const STAGGER = 110;
const EASE = "cubic-bezier(0.16, 1, 0.3, 1)";

/**
 * Get involved: a gold section with one white band of four joined cards (split
 * by thin lines), one per kind of partner. When the section scrolls into view
 * the cards travel in from beyond the right edge, one after another; hovering a
 * card fills its link into a solid pill.
 */
export function WaysToPartner() {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);
  const [reduce, setReduce] = useState(false);

  useEffect(() => {
    setReduce(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { threshold: 0.25 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const entered = shown || reduce;

  return (
    <section aria-labelledby="ways-title" className="pattern-gold overflow-hidden bg-accent py-24 text-foreground sm:py-32">
      <Container>
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm font-semibold tracking-[0.14em] uppercase">Get involved</p>
            <h2 id="ways-title" className="mt-4 text-4xl leading-[1.02] font-medium tracking-[-0.03em] sm:text-6xl">
              Ways to partner
            </h2>
          </div>
          <p className="max-w-md text-lg leading-relaxed text-foreground/80">
            Whoever you are, there is a place for you in reaching the next generation with the gospel.
          </p>
        </div>

        <div ref={ref} className="mt-12 grid grid-cols-1 overflow-hidden rounded-xl sm:mt-16 sm:grid-cols-2 lg:grid-cols-4">
          {audiences.map((a, i) => (
            <Link
              key={a.title}
              href={a.href}
              className="group flex min-h-80 flex-col border-foreground/10 bg-white p-7 outline-none not-first:border-t focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-inset sm:min-h-[26rem] sm:p-9 sm:not-first:border-t-0 sm:[&:nth-child(n+3)]:border-t lg:[&:nth-child(n+3)]:border-t-0 sm:even:border-l lg:not-first:border-l"
              style={{
                transform: entered ? "none" : "translateX(100vw)",
                transition: reduce ? "none" : `transform ${ENTER_MS}ms ${EASE} ${i * STAGGER}ms`,
              }}
            >
              <span className="text-sm font-semibold text-foreground/55 tabular-nums">0{i + 1}</span>
              <h3 className="mt-6 text-2xl leading-tight font-semibold tracking-[-0.02em] sm:text-[1.75rem]">{a.title}</h3>
              <p className="mt-3 text-base leading-relaxed text-muted-foreground">{a.text}</p>
              <span className="mt-auto pt-10">
                <span className="-ml-4 inline-flex h-11 items-center gap-2 rounded-full px-4 font-semibold text-primary transition-[background-color,color,margin] duration-300 group-hover:ml-0 group-hover:bg-primary group-hover:text-primary-foreground">
                  {a.cta}
                  <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5" aria-hidden />
                </span>
              </span>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}
