"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Large statement whose words fade in from a soft blur, one after another,
 * when it scrolls into view. Without JavaScript or with reduced motion the
 * text simply shows.
 */
export function RevealText({ text, className }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const [state, setState] = useState<"static" | "waiting" | "in">("static");

  useEffect(() => {
    const el = ref.current;
    if (!el || !window.matchMedia("(prefers-reduced-motion: no-preference)").matches) return;
    if (el.getBoundingClientRect().top < window.innerHeight * 0.85) return; // already on screen: leave it
    setState("waiting");
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setState("in");
          io.disconnect();
        }
      },
      { rootMargin: "0px 0px -15% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const words = text.split(" ");
  return (
    <p ref={ref} className={className} data-reveal={state}>
      {words.map((w, i) => (
        <span key={i} className="reveal-word" style={state === "in" ? { transitionDelay: `${i * 45}ms` } : undefined}>
          {w}
          {i < words.length - 1 ? " " : ""}
        </span>
      ))}
    </p>
  );
}
