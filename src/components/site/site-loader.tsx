"use client";

import { Fragment, useEffect, useState } from "react";

/** Columns in the stairs. */
const COLS = 5;
/** Shortest time the line stays up, so it can be read. */
const MIN_MS = 2400;
/** Longest wait: after this the site opens even if something is still loading. */
const MAX_MS = 6000;
const STEP_MS = 80; // delay between columns
const LIFT_MS = 800; // one column sliding up
const TEXT_OUT_MS = 300;
const TYPE_MS = 55; // one letter
const EASE = "cubic-bezier(0.76, 0, 0.24, 1)";

const LINE = "Make the Gospel Viral.";
/** One entry per letter; "Viral." is highlighted. */
const LETTERS = Array.from(LINE).map((ch, i) => ({ ch, i, gold: i >= LINE.indexOf("Viral.") })); // "gold" = the highlighted word, in brand yellow

/**
 * Website loader, after Skiper UI's "Stairs preloader" (skiper9): near-black navy
 * columns cover the screen while a small line is typed out, letter by letter.
 * Once the page and the first hero photo are ready, the line fades and the
 * columns slide up one after another, the right-hand one first, uncovering the
 * hero photo like a staircase. As they lift it sets <html data-loaded>, which
 * starts the hero intro (hero-intro-style.tsx). Full page loads only.
 */
export function SiteLoader() {
  const [typed, setTyped] = useState(0);
  const [textOut, setTextOut] = useState(false);
  const [lifting, setLifting] = useState(false);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    if (root.dataset.loaded) {
      setGone(true);
      return;
    }
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    root.style.overflow = "hidden";
    const start = performance.now();
    const timers: ReturnType<typeof setTimeout>[] = [];
    const later = (fn: () => void, ms: number) => timers.push(setTimeout(fn, ms));

    // type the line out, one letter at a time
    let n = 0;
    const typer = setInterval(() => {
      n += 1;
      setTyped(n);
      if (n >= LETTERS.length) clearInterval(typer);
    }, TYPE_MS);

    const open = () => {
      root.dataset.loaded = "true";
      root.style.overflow = "";
      window.dispatchEvent(new Event("site:loaded"));
    };

    // Local to this run of the effect (React's dev check runs effects twice).
    let finished = false;
    const finish = async () => {
      if (finished) return;
      finished = true;
      // make sure the first hero photo is decoded, so the opening has no pop
      const img = document.querySelector<HTMLImageElement>(".hero-media img");
      if (img) await Promise.race([img.decode().catch(() => {}), new Promise((r) => setTimeout(r, 1500))]);
      if (reduce) {
        open();
        setGone(true);
        return;
      }
      const wait = Math.max(0, MIN_MS - (performance.now() - start));
      later(() => {
        setTextOut(true);
        later(() => {
          setLifting(true);
          // the hero intro (headline, navbar) starts as the stairs lift; the
          // photo itself is already in place underneath them
          open();
          later(() => setGone(true), LIFT_MS + STEP_MS * (COLS - 1) + 100);
        }, TEXT_OUT_MS);
      }, wait);
    };

    if (document.readyState === "complete") finish();
    else window.addEventListener("load", finish, { once: true });
    later(finish, MAX_MS);

    return () => {
      clearInterval(typer);
      timers.forEach(clearTimeout);
      window.removeEventListener("load", finish);
      root.style.overflow = "";
    };
  }, []);

  if (gone) return null;

  return (
    <div aria-hidden className="site-loader pointer-events-none fixed inset-0 z-[100]">
      {/* The stairs: each column overlaps the next by 2px, so no seam shows */}
      {Array.from({ length: COLS }, (_, i) => (
        <span
          key={i}
          className="absolute inset-y-0 bg-[#06111f] will-change-transform"
          style={{
            left: `${(i * 100) / COLS}%`,
            width: `calc(${100 / COLS}% + 2px)`,
            transform: lifting ? "translate3d(0, -100%, 0)" : "translate3d(0, 0, 0)",
            transition: `transform ${LIFT_MS}ms ${EASE} ${(COLS - 1 - i) * STEP_MS}ms`,
          }}
        />
      ))}

      {/* The line: small and quiet, word by word */}
      <div
        className="absolute inset-0 grid place-items-center px-6"
        style={{ opacity: textOut ? 0 : 1, transition: `opacity ${TEXT_OUT_MS}ms ease` }}
      >
        <p className="text-center text-xl font-semibold tracking-[-0.02em] text-white sm:text-2xl lg:text-[1.75rem]">
          {/* every letter is always laid out (so the line never shifts); the ones
              not typed yet are invisible, and the cursor sits after the last one */}
          {LETTERS.map(({ ch, i, gold }) => (
            <Fragment key={i}>
              {i === typed && <Caret />}
              <span className={gold ? "text-accent" : undefined} style={{ opacity: i < typed ? 1 : 0 }}>
                {ch === " " ? "\u00a0" : ch}
              </span>
            </Fragment>
          ))}
          {typed >= LETTERS.length && <Caret />}
        </p>
      </div>
    </div>
  );
}

/** A thin blinking cursor that takes no width, so the line does not move. */
function Caret() {
  return (
    <span aria-hidden className="relative inline-block w-0 align-baseline">
      <span
        className="absolute -left-px bottom-[-0.12em] block h-[1.05em] w-[2px] bg-white"
        style={{ animation: "loader-caret 1s steps(1) infinite" }}
      />
      <style>{`@keyframes loader-caret{0%,49%{opacity:1}50%,100%{opacity:0}}`}</style>
    </span>
  );
}
