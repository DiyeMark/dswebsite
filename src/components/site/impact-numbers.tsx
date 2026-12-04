"use client";

import { useEffect, useRef, useState } from "react";
import type { Stat } from "@/content/impact";

/** "114M+" → { n: 114, suffix: "M+" }; "211,000+" → { n: 211000, suffix: "+" } */
function parse(value: string) {
  const m = value.match(/^([^\d]*)([\d,.]+)(.*)$/);
  if (!m) return { prefix: "", n: 0, suffix: value, comma: false };
  return { prefix: m[1], n: Number(m[2].replace(/,/g, "")), suffix: m[3], comma: m[2].includes(",") };
}

/**
 * Big stacked numbers with a thin line above each row and the label on the right.
 * Numbers count up once when the block scrolls into view.
 */
export function ImpactNumbers({ stats }: { stats: Stat[] }) {
  const ref = useRef<HTMLDListElement>(null);
  const [progress, setProgress] = useState(1); // 1 = final values (server render, no JS, reduced motion)

  useEffect(() => {
    const el = ref.current;
    if (!el || !window.matchMedia("(prefers-reduced-motion: no-preference)").matches) return;
    if (el.getBoundingClientRect().top < window.innerHeight * 0.9) return; // already visible: no jump
    setProgress(0);
    let raf = 0;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        const start = performance.now();
        const duration = 1800;
        const tick = (now: number) => {
          const t = Math.min(1, (now - start) / duration);
          setProgress(1 - Math.pow(1 - t, 4)); // ease-out
          if (t < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
      },
      { rootMargin: "0px 0px -20% 0px" },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <dl ref={ref}>
      {stats.map((s) => {
        const p = parse(s.value);
        const current = Math.round(p.n * progress);
        const shown = p.prefix + (p.comma ? current.toLocaleString("en-US") : String(current)) + p.suffix;
        return (
          <div key={s.label} className="flex items-start justify-between gap-6 border-t py-5 sm:py-6">
            <dd className="order-1 text-5xl leading-none font-normal tracking-[-0.03em] tabular-nums sm:text-7xl lg:text-8xl">
              <span aria-hidden>{shown}</span>
              <span className="sr-only">{s.value}</span>
            </dd>
            <dt className="order-2 max-w-[15rem] pt-1 text-right text-sm text-muted-foreground">
              {s.label}
              {s.note && <span className="mt-1 block text-xs text-muted-foreground">{s.note}</span>}
            </dt>
          </div>
        );
      })}
    </dl>
  );
}
