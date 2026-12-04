"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * Shared motion pieces, so every section moves the same way.
 * All of them show their final state without JavaScript, on the server and
 * for people who prefer reduced motion.
 */

export const EASE_OUT = "cubic-bezier(0.22, 1, 0.36, 1)";
export const EASE_IN_OUT = "cubic-bezier(0.65, 0, 0.35, 1)";

const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * True once the element has scrolled into view (and stays true). Starts true
 * on the server so content is never hidden without JavaScript, then hides
 * just before paint if the element is still below the fold.
 */
export function useInView<T extends HTMLElement>(margin = "0px 0px -15% 0px") {
  const ref = useRef<T>(null);
  const [shown, setShown] = useState(true);
  useEffect(() => {
    const el = ref.current;
    if (!el || reducedMotion()) return;
    if (el.getBoundingClientRect().top < window.innerHeight * 0.85) return; // already on screen
    setShown(false);
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { rootMargin: margin },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [margin]);
  return [ref, shown] as const;
}

/** Lifts and fades its content in when `show` turns true. `fromLg` limits the hiding to wide screens. */
export function Rise({
  show,
  delay = 0,
  fromLg = false,
  className,
  children,
}: {
  show: boolean;
  delay?: number;
  fromLg?: boolean;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div
      className={cn(
        "transition-[opacity,translate] duration-700 motion-reduce:transition-none",
        !show && (fromLg ? "lg:translate-y-6 lg:opacity-0" : "translate-y-6 opacity-0"),
        className,
      )}
      style={{ transitionTimingFunction: EASE_OUT, transitionDelay: show ? `${delay}ms` : "0ms" }}
    >
      {children}
    </div>
  );
}

/** A title whose words rise one after another from behind a mask when `show` turns true. */
export function MaskWords({
  text,
  show,
  delay = 0,
  step = 70,
  fromLg = false,
}: {
  text: string;
  show: boolean;
  delay?: number;
  step?: number;
  fromLg?: boolean;
}) {
  return (
    <>
      {text.split(" ").map((w, k, all) => (
        <span key={k} className="inline-block overflow-hidden pb-[0.08em] align-bottom">
          <span
            className={cn(
              "inline-block transition-transform duration-[900ms] motion-reduce:transition-none",
              !show && (fromLg ? "lg:translate-y-[110%]" : "translate-y-[110%]"),
            )}
            style={{ transitionTimingFunction: EASE_OUT, transitionDelay: show ? `${delay + k * step}ms` : "0ms" }}
          >
            {w}
            {k < all.length - 1 ? " " : ""}
          </span>
        </span>
      ))}
    </>
  );
}

/**
 * A figure such as "36,000+" or "~120" that counts up from zero each time
 * `run` turns true. Keeps any prefix, suffix and thousands separators.
 * Screen readers get the final value. `fromLg` skips the count on small screens.
 */
export function CountUp({ value, run, delay = 0, fromLg = false }: { value: string; run: boolean; delay?: number; fromLg?: boolean }) {
  const [shown, setShown] = useState(value);

  useEffect(() => {
    const m = value.match(/^([^0-9]*)([0-9][0-9,]*(?:\.[0-9]+)?)(.*)$/);
    if (!m || !run) return;
    if (reducedMotion() || (fromLg && !window.matchMedia("(min-width: 1024px)").matches)) {
      setShown(value);
      return;
    }
    const [, pre, digits, post] = m;
    const target = Number(digits.replace(/,/g, ""));
    const comma = digits.includes(",");
    const decimals = digits.includes(".") ? digits.split(".")[1].length : 0;
    let raf = 0;
    const start = performance.now() + delay;
    const step = (now: number) => {
      const t = Math.min(1, Math.max(0, (now - start) / 1300));
      const n = target * (1 - Math.pow(1 - t, 4));
      const text = decimals
        ? n.toFixed(decimals)
        : comma
          ? Math.round(n).toLocaleString("en-US")
          : String(Math.round(n));
      setShown(`${pre}${text}${post}`);
      if (t < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [run, value, delay, fromLg]);

  return (
    <>
      <span aria-hidden>{shown}</span>
      <span className="sr-only">{value}</span>
    </>
  );
}

/**
 * Whole-block entrance for a section: once it scrolls into view, the block
 * rises `offset` px and fades in as one piece, `delay` ms after it enters.
 * Used on sections that have their own interaction (so nothing inside moves
 * separately) and on quiet heading blocks. Plays once.
 */
export function Reveal({
  delay = 0,
  offset = 48,
  className,
  children,
}: {
  delay?: number;
  offset?: number;
  className?: string;
  children: ReactNode;
}) {
  const [ref, shown] = useInView<HTMLDivElement>("0px 0px -12% 0px");
  const wait = shown ? `${delay}ms` : "0ms";
  return (
    <div
      ref={ref}
      className={cn("motion-reduce:!translate-none motion-reduce:!opacity-100", className)}
      style={{
        opacity: shown ? 1 : 0,
        translate: shown ? "none" : `0 ${offset}px`,
        transition: `opacity 900ms ${EASE_OUT} ${wait}, translate 1100ms ${EASE_OUT} ${wait}`,
      }}
    >
      {children}
    </div>
  );
}
