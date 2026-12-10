"use client";

import { useEffect, useRef, useState } from "react";
import { campuses } from "@/content/campuses";
import { ETHIOPIA_BOX, ETHIOPIA_DOTS } from "@/content/ethiopia-map";

/* ══ Campus map ══════════════════════════════════════════════
   Ethiopia drawn in dots, with a gold marker on each campus named in our
   reports. One SVG in degrees (x = longitude, y = latitude flipped), so the
   dots and the campuses always line up at any size. Drawn for a white
   background; the hero places it (pass size and position in `className`).

   ── MOTION ──────────────────────────────────────────────
   The campuses land one after another, then the map visits them in turn:
   the campus in focus grows, sends out a ring and shows its name, then
   hands over to the next. Clicking a campus (or Enter on it) shows it
   straight away; the tour waits a while, then carries on from there. The
   tour runs only while the map is on screen. People who ask for reduced
   motion see every campus at once, with no tour, and can still click one. */

const { west, north, width, height } = ETHIOPIA_BOX;
const PAD = 0.4; // degrees around the land, so the rings are not clipped
const VB = { x: -PAD, y: -PAD, w: width + PAD * 2, h: height + PAD * 2 };
/** how long each campus stays in focus */
const STEP_MS = 2600;
/** how long a clicked campus stays before the tour carries on from it */
const HOLD_MS = 8000;
/** how near a click must be to a campus to show it, in degrees */
const REACH = 0.7;
/** gap between campuses landing at the start */
const LAND_MS = 120;

const DOTS: [number, number][] = [];
for (let i = 0; i < ETHIOPIA_DOTS.length; i += 2) DOTS.push([ETHIOPIA_DOTS[i], ETHIOPIA_DOTS[i + 1]]);

const PINS = campuses.map((c) => {
  const x = c.lon - west;
  const y = north - c.lat;
  return { ...c, x, y, left: ((x - VB.x) / VB.w) * 100, top: ((y - VB.y) / VB.h) * 100 };
});

export function CampusMap({ className }: { className?: string }) {
  const box = useRef<HTMLElement>(null);
  const [active, setActive] = useState(-1);
  // shared with the tour: where it is, and until when a clicked campus holds it
  const at = useRef(-1);
  const holdUntil = useRef(0);

  /** show one campus now (a click or a key), and keep it a while before the tour moves on */
  const pick = (i: number) => {
    at.current = i;
    holdUntil.current = performance.now() + HOLD_MS;
    setActive(i);
  };

  useEffect(() => {
    const el = box.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let timer = 0;
    let visible = false;
    const tick = () => {
      if (visible && performance.now() >= holdUntil.current) {
        at.current = (at.current + 1) % PINS.length;
        setActive(at.current);
      }
      timer = window.setTimeout(tick, STEP_MS);
    };
    // the tour starts once every campus has landed
    const start = window.setTimeout(tick, 600 + PINS.length * LAND_MS + 400);
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    io.observe(el);
    return () => {
      clearTimeout(start);
      clearTimeout(timer);
      io.disconnect();
    };
  }, []);

  const pin = active >= 0 ? PINS[active] : null;

  return (
    <figure ref={box} className={`campus-map ${className ?? ""}`}>
      <style>{CSS}</style>
      <svg
        viewBox={`${VB.x} ${VB.y} ${VB.w} ${VB.h}`}
        className="block h-auto w-full overflow-visible"
        role="group"
        aria-labelledby="campus-map-title"
        // a click anywhere near a campus shows the nearest one, so close
        // neighbours (Hawassa and Arsi Negele) and fingertips both work
        onClick={(e) => {
          const svg = e.currentTarget;
          const m = svg.getScreenCTM();
          if (!m) return;
          const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(m.inverse());
          let best = -1;
          let dist = REACH;
          PINS.forEach((c, i) => {
            const d = Math.hypot(c.x - p.x, c.y - p.y);
            if (d < dist) [best, dist] = [i, d];
          });
          if (best >= 0) pick(best);
        }}
      >
        <title id="campus-map-title">{`Map of Ethiopia with the ${PINS.length} campuses named in our reports`}</title>
        <g className="cm-land" aria-hidden>
          {DOTS.map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r={0.075} />
          ))}
        </g>
        <g>
          {PINS.map((c, i) => (
            <g key={c.name} transform={`translate(${c.x.toFixed(2)} ${c.y.toFixed(2)})`}>
              <g className="cm-drop" style={{ "--n": i } as React.CSSProperties}>
                <g
                  className={`cm-pin${i === active ? " is-on" : ""}`}
                  role="button"
                  tabIndex={0}
                  aria-label={`${c.name}, ${c.city}`}
                  aria-pressed={i === active}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      pick(i);
                    }
                  }}
                >
                  <circle r={0.2} className="cm-ring" />
                  <circle r={0.17} className="cm-dot" />
                </g>
              </g>
            </g>
          ))}
        </g>
      </svg>

      {/* the name of the campus in focus, kept the same size whatever the map's size */}
      {pin && (
        <p
          key={pin.name}
          aria-hidden
          className="cm-label pointer-events-none absolute"
          // the label leans the way of the edge it is near, so long names stay on screen
          style={{ left: `${pin.left}%`, top: `${pin.top}%`, "--lean": `${Math.min(85, Math.max(15, pin.left))}%` } as React.CSSProperties}
        >
          <span className="block text-sm leading-tight font-semibold text-primary sm:text-base">{pin.name}</span>
          <span className="block text-xs text-muted-foreground sm:text-sm">{pin.city}</span>
        </p>
      )}
    </figure>
  );
}

const CSS = `
.campus-map { position: absolute; }
.campus-map .cm-land circle { fill: rgb(18 53 91 / 0.2); }
.campus-map .cm-drop, .campus-map .cm-pin { transform-box: fill-box; transform-origin: center; }
.campus-map .cm-pin { cursor: pointer; outline: none; transition: transform 0.5s cubic-bezier(0.22, 1, 0.36, 1); }
.campus-map .cm-pin:focus-visible .cm-dot { stroke: var(--primary); stroke-width: 0.08; }
.campus-map .cm-pin:hover .cm-dot { fill: var(--primary); }
.campus-map .cm-pin.is-on { transform: scale(1.7); }
.campus-map .cm-dot { fill: var(--accent); stroke: #fff; stroke-width: 0.05; }
.campus-map .cm-pin.is-on .cm-dot { fill: var(--primary); }
.campus-map .cm-ring { fill: none; stroke: var(--accent); stroke-width: 0.04; opacity: 0; transform-box: fill-box; transform-origin: center; }
.campus-map .cm-label {
  margin: 0; transform: translate(calc(-1 * var(--lean)), calc(-100% - 1.4rem));
  white-space: nowrap; padding: 0.5rem 0.75rem; border-radius: 6px;
  background: #fff; box-shadow: 0 6px 24px rgb(18 53 91 / 0.16), 0 0 0 1px rgb(18 53 91 / 0.08);
}
.campus-map .cm-label::after {
  content: ""; position: absolute; left: var(--lean); top: 100%; width: 10px; height: 10px; margin: -5px 0 0 -5px;
  background: #fff; transform: rotate(45deg); box-shadow: 1px 1px 0 rgb(18 53 91 / 0.08);
}
@keyframes cm-land { from { transform: scale(0); opacity: 0; } to { transform: none; opacity: 1; } }
@keyframes cm-ping { 0% { transform: scale(1); opacity: 0.9; } 100% { transform: scale(3.6); opacity: 0; } }
@keyframes cm-label { from { opacity: 0; translate: 0 6px; } to { opacity: 1; translate: 0 0; } }
@media (prefers-reduced-motion: no-preference) {
  html[data-loaded] .campus-map .cm-drop { animation: cm-land 0.6s cubic-bezier(0.34, 1.56, 0.64, 1) both; animation-delay: calc(0.6s + var(--n) * ${LAND_MS}ms); }
  .campus-map .cm-pin.is-on .cm-ring { animation: cm-ping 1.6s cubic-bezier(0.22, 1, 0.36, 1) 2; }
  .campus-map .cm-label { animation: cm-label 0.45s cubic-bezier(0.22, 1, 0.36, 1) both; }
}
`;
