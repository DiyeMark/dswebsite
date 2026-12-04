"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, NavArrowLeft, NavArrowRight, Pause, Play } from "iconoir-react";
import { campaigns } from "@/content/campaigns";
import { cn } from "@/lib/utils";

const SLIDE_MS = 7000;
/** Card corner radius, and how far the poster sits in from the open card's edge.
 *  The poster's own radius is RADIUS - INSET so both curves stay concentric. */
const RADIUS = 32;
const INSET = 8;
const EASE = "cubic-bezier(0.65, 0, 0.35, 1)";

type Layout = {
  sideW: number;
  sideH: number;
  /** active card: picture width + panel width (side by side), or stacked on phones */
  imgW: number;
  panelW: number;
  activeH: number;
  stacked: boolean;
  gap: number;
  stageH: number;
  /** poster height on the stacked (phone) card */
  posterH: number;
};

function layoutFor(width: number): Layout {
  if (width >= 1280)
    return { sideW: 350, sideH: 490, imgW: 400, panelW: 450, activeH: 580, stacked: false, gap: 20, stageH: 670, posterH: 0 };
  if (width >= 1024)
    return { sideW: 300, sideH: 430, imgW: 360, panelW: 400, activeH: 590, stacked: false, gap: 18, stageH: 680, posterH: 0 };
  if (width >= 640)
    return { sideW: 260, sideH: 380, imgW: 300, panelW: 330, activeH: 496, stacked: false, gap: 16, stageH: 576, posterH: 0 };
  const w = Math.min(width - 32, 420);
  return { sideW: Math.round(w * 0.66), sideH: 360, imgW: w, panelW: 0, activeH: 744, stacked: true, gap: 14, stageH: 814, posterH: 340 };
}

/**
 * Campaign carousel, after the "Pilot stories" pattern: the active campaign is a
 * wide dark card (poster left, details right) in the centre; its neighbours are
 * poster cards. Moving on, the card shrinks back to a poster, the next one widens
 * and its details fade in after it opens. Autoplays (with a progress line and a
 * pause button), and can be dragged, swiped, scrolled sideways or moved with the
 * arrows, dots and arrow keys. Reduced motion: no autoplay, no slide animation.
 */
export function CampaignCarousel() {
  const stageRef = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(0);
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [hovered, setHovered] = useState(false);
  const [inView, setInView] = useState(false);
  const [reduce, setReduce] = useState(false);
  const [drag, setDrag] = useState(0);
  const dragStart = useRef<number | null>(null);
  const moved = useRef(false);
  const wheelLock = useRef(0);
  const lastIndex = useRef(0);
  const fromOffsets = useRef<number[]>([]);
  const panelRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [contentH, setContentH] = useState(0);
  const [fontsReady, setFontsReady] = useState(0);
  const n = campaigns.length;

  const go = useCallback((i: number) => setIndex(((i % n) + n) % n), [n]);

  useLayoutEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    setWidth(el.clientWidth);
    const ro = new ResizeObserver(([e]) => setWidth(e.contentRect.width));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduce(mq.matches);
    const el = stageRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.25 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    document.fonts?.ready.then(() => setFontsReady((t) => t + 1));
  }, []);

  // Measure the open card's details at their natural height.
  useLayoutEffect(() => {
    const el = panelRefs.current[index];
    if (!el) return;
    const prev = el.style.minHeight;
    el.style.minHeight = "0px";
    setContentH(el.offsetHeight);
    el.style.minHeight = prev;
  }, [index, width, fontsReady]);

  const running = playing && !hovered && inView && !reduce;

  // Autoplay with a progress line. One animation-frame loop moves the line
  // (transform only, no layout work) and turns the page when it is full.
  // Pausing keeps the line where it is; it carries on from there.
  const progress = useRef(0);
  const barRef = useRef<HTMLSpanElement | null>(null);
  const paint = () => {
    if (barRef.current) barRef.current.style.transform = `scaleX(${progress.current.toFixed(4)})`;
  };
  // reset before the new card is drawn, so its line never flashes full
  useLayoutEffect(() => {
    progress.current = 0;
    paint();
    setHovered(false);
  }, [index]);
  useEffect(() => {
    if (!running) return;
    let last = performance.now();
    let raf = requestAnimationFrame(function tick(now) {
      progress.current = Math.min(1, progress.current + (now - last) / SLIDE_MS);
      last = now;
      paint();
      if (progress.current >= 1) go(index + 1);
      else raf = requestAnimationFrame(tick);
    });
    return () => cancelAnimationFrame(raf);
  }, [running, index, go]);

  const L = layoutFor(width || 1440);
  const activeW = L.stacked ? L.imgW : L.imgW + L.panelW;
  // The open card grows if its details need more room than the default height.
  const activeH = Math.max(L.activeH, contentH + (L.stacked ? L.posterH : 0));
  const stageH = L.stageH + (activeH - L.activeH);

  // Endless loop: each card sits at its circular distance from the open one
  // (n = 6 gives -2 … 3), so after the last campaign comes the first again.
  const offsetOf = (i: number) => {
    let k = (((i - index) % n) + n) % n;
    if (k > n / 2) k -= n;
    return k;
  };
  const activeLeft = (width || 1440) / 2 - activeW / 2 + drag;
  const leftOf = (k: number) =>
    k === 0
      ? activeLeft
      : k > 0
        ? activeLeft + activeW + L.gap + (k - 1) * (L.sideW + L.gap)
        : activeLeft + k * (L.sideW + L.gap);

  // A card that wraps from one end to the other (both positions off screen)
  // jumps there without animating. The "from" offsets only change with index,
  // so every re-render for the same move makes the same decision.
  if (lastIndex.current !== index) {
    const from = lastIndex.current;
    fromOffsets.current = campaigns.map((_, i) => {
      let k = (((i - from) % n) + n) % n;
      if (k > n / 2) k -= n;
      return k;
    });
    lastIndex.current = index;
  }
  const jumped = (i: number) => {
    const from = fromOffsets.current[i];
    const to = offsetOf(i);
    return from !== undefined && Math.sign(from) !== Math.sign(to) && Math.abs(from) >= 2 && Math.abs(to) >= 2;
  };

  const motion = `left 700ms ${EASE}, width 700ms ${EASE}, height 700ms ${EASE}, top 700ms ${EASE}, border-radius 700ms ${EASE}`;
  const transition = reduce || dragStart.current !== null ? "none" : motion;

  const onPointerDown = (e: React.PointerEvent) => {
    dragStart.current = e.clientX;
    moved.current = false;
  };
  const onPointerMove = (e: React.PointerEvent) => {
    if (dragStart.current === null) return;
    const dx = e.clientX - dragStart.current;
    if (Math.abs(dx) > 6) moved.current = true;
    setDrag(dx);
  };
  const endDrag = () => {
    if (dragStart.current === null) return;
    const dx = drag;
    dragStart.current = null;
    setDrag(0);
    if (dx < -60) go(index + 1);
    else if (dx > 60) go(index - 1);
  };
  const onWheel = (e: React.WheelEvent) => {
    if (Math.abs(e.deltaX) < Math.abs(e.deltaY) || Math.abs(e.deltaX) < 25) return;
    const now = Date.now();
    if (now < wheelLock.current) return;
    wheelLock.current = now + 650;
    go(index + (e.deltaX > 0 ? 1 : -1));
  };

  const current = campaigns[index];

  return (
    <div
    >
      <div
        ref={stageRef}
        role="region"
        aria-roledescription="carousel"
        aria-label="Campaigns"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") go(index + 1);
          if (e.key === "ArrowLeft") go(index - 1);
        }}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onPointerLeave={endDrag}
        onWheel={onWheel}
        onClickCapture={(e) => {
          if (moved.current) {
            e.preventDefault();
            e.stopPropagation();
            moved.current = false;
          }
        }}
        className="relative touch-pan-y overflow-hidden outline-none select-none focus-visible:ring-2 focus-visible:ring-primary/40"
        style={{ height: stageH, opacity: width ? 1 : 0, transition: "opacity 300ms" }}
      >
        <p className="sr-only" aria-live="polite">
          {current.name}, {current.when}. {index + 1} of {n}.
        </p>
        {campaigns.map((c, i) => {
          const active = i === index;
          const w = active ? activeW : L.sideW;
          const h = active ? activeH : L.sideH;
          const t = jumped(i) ? "none" : transition;
          return (
            <div
              key={c.name + c.when}
              role="group"
              aria-roledescription="slide"
              aria-label={`${c.name}, ${c.when}`}
              aria-hidden={!active}
              className={cn(
                "absolute overflow-hidden bg-[#1d1f22] shadow-[0_24px_48px_-24px_rgb(14_26_43/0.45)]",
                !active && "cursor-pointer",
              )}
              style={{ left: leftOf(offsetOf(i)), top: (stageH - h) / 2, width: w, height: h, borderRadius: RADIUS, transition: t }}
              onClick={() => !active && go(i)}
              onMouseEnter={active ? () => setHovered(true) : undefined}
              onMouseLeave={active ? () => setHovered(false) : undefined}
            >
              {/* Poster */}
              <div
                className="absolute overflow-hidden"
                style={{
                  top: active ? INSET : 0,
                  left: active ? INSET : 0,
                  width: active ? L.imgW - 2 * INSET : w,
                  height: active ? (L.stacked ? L.posterH : h) - 2 * INSET : h,
                  borderRadius: active ? RADIUS - INSET : RADIUS,
                  transition: t,
                }}
              >
                <Image
                  src={c.poster.src}
                  alt={active ? c.poster.alt : ""}
                  fill
                  sizes="(min-width: 1280px) 400px, 360px"
                  loading="eager"
                  placeholder="blur"
                  className="object-cover"
                  draggable={false}
                />
                {/* Side-card label */}
                <div
                  className={cn(
                    "absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/30 to-transparent px-6 pt-20 pb-6 text-white transition-opacity duration-300",
                    active ? "opacity-0" : "opacity-100 delay-300",
                  )}
                >
                  <p className="text-lg font-semibold">{c.name}</p>
                  <p className="text-sm text-white/75">{c.when}</p>
                </div>
                {/* Active: caption + controls, like a video player */}
                <div
                  className={cn(
                    "absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 via-black/25 to-transparent px-6 pt-24 pb-5 text-white transition-opacity duration-500",
                    active ? "opacity-100 delay-500" : "opacity-0",
                  )}
                >
                  <p className="text-center text-xl font-medium lg:text-2xl">{c.meaning}</p>
                  <div className="mt-4 flex items-center gap-3">
                    <button
                      type="button"
                      tabIndex={active ? 0 : -1}
                      onClick={(e) => {
                        e.stopPropagation();
                        setPlaying((p) => !p);
                      }}
                      aria-label={playing ? "Pause the carousel" : "Play the carousel"}
                      className="grid size-9 shrink-0 place-items-center rounded-full bg-white/15 backdrop-blur hover:bg-white/25"
                    >
                      {playing ? <Pause className="size-3.5" aria-hidden /> : <Play className="size-3.5" aria-hidden />}
                    </button>
                    <span className="relative h-[2px] flex-1 overflow-hidden rounded-full bg-white/25">
                      {active && (
                        <span
                          ref={barRef}
                          className="absolute inset-0 origin-left bg-white will-change-transform"
                          style={{ transform: `scaleX(${progress.current})` }}
                        />
                      )}
                    </span>
                  </div>
                </div>
              </div>

              {/* Details panel (right on wide screens, below on phones) */}
              <div
                className="absolute text-white"
                style={
                  L.stacked
                    ? { left: 0, right: 0, top: L.posterH, bottom: 0 }
                    : { left: L.imgW, top: 0, bottom: 0, width: L.panelW }
                }
              >
                <div
                  ref={(el) => {
                    panelRefs.current[i] = el;
                  }}
                  className={cn(
                    "flex min-h-full flex-col p-7 transition-[opacity,translate] duration-500 lg:p-9 xl:p-11",
                    active ? "translate-y-0 opacity-100 delay-[450ms]" : "pointer-events-none translate-y-2 opacity-0 duration-150",
                  )}
                >
                  <p className="text-[1.75rem] leading-tight font-semibold tracking-[-0.02em] lg:text-4xl">{c.name}</p>
                  <p className="mt-2 text-sm text-white/60 lg:text-base">
                    <span lang="am">{c.hashtag}</span> · {c.when}
                  </p>
                  {width >= 1024 && <p className="mt-5 text-base leading-relaxed text-white/75 xl:text-[1.0625rem]">{c.description}</p>}

                  <dl className="mt-auto pt-4">
                    {[{ label: "When", value: c.dates }, ...c.stats].slice(0, L.stacked ? 3 : 4).map((s) => (
                      <div key={s.label} className="flex flex-col-reverse border-t border-white/10 py-2.5 lg:py-3">
                        <dd className="text-lg font-medium tabular-nums lg:text-xl">{s.value}</dd>
                        <dt className="text-xs text-white/55 lg:text-sm">{s.label}</dt>
                      </div>
                    ))}
                  </dl>

                  <div className="mt-4 border-t border-white/10 pt-4">
                    {width >= 640 && <p className="text-xs text-white/55 lg:text-sm">Inspired by this campaign?</p>}
                    <Link
                      href="/partner"
                      tabIndex={active ? 0 : -1}
                      className="mt-3 flex h-12 shrink-0 items-center justify-between rounded-full bg-white/10 pr-1.5 pl-6 text-sm font-medium lg:h-14 lg:text-base transition-colors hover:bg-white/20"
                    >
                      Partner on a campaign
                      <span className="grid size-9 place-items-center rounded-full bg-accent text-accent-foreground lg:size-11">
                        <ArrowUpRight className="size-5" aria-hidden />
                      </span>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Arrows and dots */}
      <div className="mt-10 flex justify-center">
        <div className="flex items-center gap-3 rounded-full bg-muted p-1.5">
          <button
            type="button"
            onClick={() => go(index - 1)}
            aria-label="Previous campaign"
            className="grid size-12 place-items-center rounded-full bg-white text-foreground shadow-sm transition-colors hover:bg-white/70"
          >
            <NavArrowLeft className="size-5" aria-hidden />
          </button>
          <div className="flex items-center gap-1.5 px-1">
            {campaigns.map((c, i) => (
              <button
                key={c.name + c.when}
                type="button"
                onClick={() => go(i)}
                aria-label={`Show ${c.name}, ${c.when}`}
                aria-current={i === index}
                className={cn(
                  "h-2 rounded-full transition-all duration-300",
                  i === index ? "w-7 bg-foreground/70" : "w-2 bg-foreground/20 hover:bg-foreground/40",
                )}
              />
            ))}
          </div>
          <button
            type="button"
            onClick={() => go(index + 1)}
            aria-label="Next campaign"
            className="grid size-12 place-items-center rounded-full bg-white text-foreground shadow-sm transition-colors hover:bg-white/70"
          >
            <NavArrowRight className="size-5" aria-hidden />
          </button>
        </div>
      </div>
    </div>
  );
}
