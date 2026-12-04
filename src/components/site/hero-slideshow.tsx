"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import type { Media } from "@/content/media";

const SLIDE_MS = 6000;
const pad = (n: number) => String(n).padStart(2, "0");

/**
 * Full-screen hero photos that cross-fade every 6 seconds, with a
 * "01 / 04" counter and progress lines at the bottom right.
 * Reduced motion: stays on the first photo and hides the counter.
 */
export function HeroSlideshow({ slides }: { slides: Media[] }) {
  const [index, setIndex] = useState(0);
  const [motion, setMotion] = useState(false);
  // the slideshow starts once the site loader has finished
  const [started, setStarted] = useState(false);

  useEffect(() => {
    if (document.documentElement.dataset.loaded) return setStarted(true);
    const on = () => setStarted(true);
    window.addEventListener("site:loaded", on);
    return () => window.removeEventListener("site:loaded", on);
  }, []);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: no-preference)");
    setMotion(mq.matches);
    const onChange = () => setMotion(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    if (!motion || !started) return;
    const t = setTimeout(() => setIndex((i) => (i + 1) % slides.length), SLIDE_MS);
    return () => clearTimeout(t);
  }, [index, motion, started, slides.length]);

  return (
    <>
      <div className="hero-media absolute inset-0 -z-20">
        {slides.map((slide, i) => (
          <Image
            key={i}
            src={slide.src}
            alt={i === 0 ? slide.alt : ""}
            fill
            preload={i === 0}
            placeholder={i === 0 ? "blur" : "empty"}
            // on tall screens the wide photo fills the height, so ask for a width-to-match
            sizes="(orientation: portrait) 180vh, 100vw"
            className={
              "object-cover object-[60%_30%] transition-opacity duration-1000 ease-in-out " +
              (i === index ? "opacity-100" : "opacity-0")
            }
          />
        ))}
      </div>

      {motion && (
        <div
          aria-hidden
          style={{ "--i": 1 } as React.CSSProperties}
          className="hero-rise absolute right-5 bottom-[calc(var(--hero-fade,0px)+4.75rem)] hidden items-center gap-5 text-white [filter:drop-shadow(0_1px_6px_rgb(11_22_38/0.5))] sm:right-10 sm:bottom-[calc(var(--hero-fade,0px)+5.875rem)] md:flex lg:right-20"
        >
          <span className="text-lg font-medium tabular-nums">
            {pad(index + 1)} <span className="text-white/60">/ {pad(slides.length)}</span>
          </span>
          <span className="flex gap-2">
            {slides.map((_, i) => (
              <span key={i} className="relative h-[3px] w-10 overflow-hidden rounded-full bg-white/35 lg:w-14">
                {i < index && <span className="absolute inset-0 bg-white" />}
                {i === index && started && (
                  <span
                    key={index}
                    className="absolute inset-0 origin-left bg-white will-change-transform"
                    style={{ animation: `slide-progress ${SLIDE_MS}ms linear forwards` }}
                  />
                )}
              </span>
            ))}
          </span>
        </div>
      )}
    </>
  );
}
