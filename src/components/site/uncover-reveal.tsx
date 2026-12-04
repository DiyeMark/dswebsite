"use client";

import { useEffect, useRef } from "react";

/**
 * Footer reveal in two steps: first the (empty) background is uncovered as the
 * page scrolls up, then, once most of it is showing, the content fades up on a
 * timer, one item after another (data-reveal = order). Scrolling back up hides
 * it again so it replays. Works for the pinned footer on desktop and the normal
 * footer on phones. Reduced motion: content is simply shown.
 */
export function UncoverReveal({ children, className }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = ref.current;
    const main = document.getElementById("main");
    if (!root || !main || !window.matchMedia("(prefers-reduced-motion: no-preference)").matches) return;
    const items = Array.from(root.querySelectorAll<HTMLElement>("[data-reveal]"));
    let shown: boolean | null = null;

    const set = (show: boolean) => {
      if (show === shown) return;
      shown = show;
      for (const el of items) {
        const delay = show ? Math.round((Number(el.dataset.reveal) || 0) * 80) : 0;
        const dur = show ? 750 : 200;
        el.style.transition = `opacity ${dur}ms ease ${delay}ms, transform ${dur}ms cubic-bezier(0.22, 1, 0.36, 1) ${delay}ms, filter ${dur}ms ease ${delay}ms`;
        el.style.opacity = show ? "1" : "0";
        el.style.transform = show ? "none" : "translateY(28px)";
        el.style.filter = show ? "none" : "blur(6px)";
      }
    };

    let frame = 0;
    const update = () => {
      const vh = window.innerHeight;
      const h = root.offsetHeight || 1;
      const uncovered = vh - main.getBoundingClientRect().bottom; // px of footer showing
      const showAt = Math.min(h * 0.35, vh * 0.3);
      if (uncovered >= showAt) set(true);
      else if (uncovered < showAt * 0.4) set(false);
    };
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    };
    // start hidden without animating, then check the current position
    for (const el of items) {
      el.style.opacity = "0";
      el.style.transform = "translateY(28px)";
      el.style.filter = "blur(6px)";
    }
    shown = false;
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
