"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { createDialSounds, type DialSounds } from "@/lib/dial-sounds";

/* ══ Year dial (About › Ebenezer) ══════════════════════════════
   The year over a ruler. As the milestones scroll past, the ruler
   runs under a fixed gold mark and the big year counts with it.

   Adapted from Bencho's "Time scrubber" (MIT, bencho.dev/licence):
   the same spring, the same dial falloff and the same rolling
   digits, driven by the page's scroll instead of a drag. Under the
   year sits the line for the milestone it has reached.

   ── WHERE THE RULER IS ──────────────────────────────────
   The section is a tall track with the panel pinned inside it. How
   far the track has scrolled picks a place between two milestones;
   the middle of each step eases from one year to the next while its
   ends rest on the years, so every milestone holds still long enough
   to read. Between two milestones the ruler, and the count, travel
   through the years in between, and the line under the year is the
   latest milestone the count has reached.

   ── ONE SPRING FOR EVERYTHING THAT SETTLES ──────────────
   Scrolling only moves the target; one spring carries the ruler to
   it. Frames, not milliseconds: `dt` is in sixtieths of a second and
   is clamped, so a dropped frame moves it as far as the frames it
   replaced. The loop parks itself the moment the value has settled,
   so nothing runs while the page is still.

   ── A DIAL SEEN FROM THE FRONT ──────────────────────────
   Ticks at the centre stand tall and bright and fall away toward the
   edges, in height and in ink, which is what makes a flat strip read
   as the face of a wheel. Only the ticks near the window are drawn
   at all, so sixteen years of them cost about a hundred.

   ── IT COUNTS OUT LOUD ──────────────────────────────────
   A quiet click for every mark that passes the line and a firmer one
   on each new year (lib/dial-sounds.ts), unless the switch is off.
   Browsers only allow sound after a click or tap, so until then it
   is silent; any click on the page wakes it. */

/* px per year along the ruler */
const PX = 96;
/* a tick every tenth of a year: tall on the year, middling on the half */
const PER_YEAR = 10;

/* Read once. A preference, not a live input. */
const stillness = () =>
  typeof window !== "undefined" && !!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));
/* rests at both ends of a step, moves in the middle 60% of it */
const hold = (t: number) => {
  const u = clamp((t - 0.2) / 0.6, 0, 1);
  return u * u * (3 - 2 * u);
};

/* ── a digit that rolls, through a window that fades ────────
   A strip of 0–9 slides to the digit, but the window it slides
   through is taller than the line and fades to nothing at its top
   and bottom instead of clipping. Each digit sits in a cell with
   room above and below it, so at rest the neighbours are wholly
   outside the window, and on the move a digit leaves and arrives
   through the fade rather than being sliced by an edge. It smears a
   little while it rolls: a short blur restarted on every change, two
   names taken in turn because re-applying the same one does not
   replay. */
function Digit({ d }: { d: string }) {
  const prev = useRef(d);
  const flip = useRef<boolean | null>(null);
  if (prev.current !== d) {
    prev.current = d;
    flip.current = !flip.current;
  }
  return (
    <span className="yd-col">
      <span
        className="yd-strip"
        data-flip={flip.current === null ? undefined : flip.current ? "a" : "b"}
        style={{ transform: `translateY(${-Number(d) * 1.5}em)` }}
      >
        {"0123456789".split("").map((n) => (
          <span key={n}>{n}</span>
        ))}
      </span>
    </span>
  );
}

export function YearDial({
  milestones,
  track,
  sound = true,
}: {
  /** Click as it counts. */
  sound?: boolean;
  /** Oldest first: each milestone's year and its line. */
  milestones: { year: string; text: string }[];
  /** The tall element the pinned panel scrolls through. */
  track: React.RefObject<HTMLElement | null>;
}) {
  const years = useMemo(() => milestones.map((m) => Number(m.year)), [milestones]);
  const first = years[0];
  const last = years[years.length - 1];
  const [pos, setPos] = useState(first);
  const p = useRef({ x: first, v: 0, to: first });
  const raf = useRef(0);
  const ruler = useRef<HTMLDivElement>(null);
  const [half, setHalf] = useState(260);
  const audio = useRef<DialSounds | null>(null);
  const soundOn = useRef(sound);
  soundOn.current = sound;
  const heard = useRef({ tick: 0, year: 0 });

  useEffect(() => {
    const a = createDialSounds();
    audio.current = a;
    const wake = () => a.wake();
    window.addEventListener("pointerdown", wake);
    window.addEventListener("keydown", wake);
    return () => {
      window.removeEventListener("pointerdown", wake);
      window.removeEventListener("keydown", wake);
      a.dispose();
      audio.current = null;
    };
  }, []);

  useEffect(() => {
    const still = stillness();

    /* the year for how far the track has scrolled */
    const target = () => {
      const el = track.current;
      if (!el) return first;
      const r = el.getBoundingClientRect();
      const travel = Math.max(1, r.height - window.innerHeight);
      const f = clamp(-r.top / travel, 0, 1) * (years.length - 1);
      const i = Math.min(Math.floor(f), years.length - 2);
      return years[i] + hold(f - i) * (years[i + 1] - years[i]);
    };

    /* a click for every mark that passes the line, a firmer one on a new year */
    const hear = (x: number) => {
      const h = heard.current;
      const tick = Math.floor(x * PER_YEAR);
      const year = Math.round(x);
      if (tick === h.tick && year === h.year) return;
      const newYear = year !== h.year;
      h.tick = tick;
      h.year = year;
      if (!soundOn.current || !audio.current) return;
      if (newYear) audio.current.year();
      else if (!still) audio.current.tick();
    };

    const set = (x: number) => {
      p.current.x = x;
      hear(x);
      setPos(x);
    };

    const run = () => {
      if (raf.current) return;
      let prev = 0;
      const tick = (t: number) => {
        const dt = prev ? clamp((t - prev) / 16.67, 0, 2.5) : 1;
        prev = t;
        const c = p.current;
        /* near-critical: glides in and lands with a hint of give,
           no swing back and no slow creep at the end */
        c.v += ((c.to - c.x) * 0.022 - c.v * 0.26) * dt;
        const x = c.x + c.v * dt;
        if (Math.abs(c.to - x) < 0.001 && Math.abs(c.v) < 0.001) {
          c.v = 0;
          set(c.to);
          raf.current = 0;
          return;
        }
        set(x);
        raf.current = requestAnimationFrame(tick);
      };
      raf.current = requestAnimationFrame(tick);
    };

    const onScroll = () => {
      p.current.to = target();
      if (still) {
        p.current.v = 0;
        set(p.current.to);
        return;
      }
      run();
    };

    /* start where the page already is, without a glide (or a click) */
    p.current.to = target();
    heard.current = { tick: Math.floor(p.current.to * PER_YEAR), year: Math.round(p.current.to) };
    set(p.current.to);

    const measure = () => {
      const el = ruler.current;
      if (el) setHalf(Math.max(120, el.clientWidth / 2 - 24));
    };
    measure();
    const ro = new ResizeObserver(measure);
    if (ruler.current) ro.observe(ruler.current);

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      ro.disconnect();
      cancelAnimationFrame(raf.current);
      raf.current = 0;
    };
  }, [years, track, first, last]);

  /* ── the ticks in the window ───────────────────────────── */
  const ticks: { k: number; x: number; f: number; kind: "year" | "half" | "tenth" }[] = [];
  const span = half / PX + 0.3;
  const lo = Math.max(Math.ceil((pos - span) * PER_YEAR), first * PER_YEAR);
  const hi = Math.min(Math.floor((pos + span) * PER_YEAR), last * PER_YEAR);
  for (let k = lo; k <= hi; k++) {
    const x = (k / PER_YEAR - pos) * PX;
    const f = clamp(1 - Math.pow(Math.abs(x) / half, 2), 0, 1);
    ticks.push({ k, x, f, kind: k % PER_YEAR === 0 ? "year" : k % (PER_YEAR / 2) === 0 ? "half" : "tenth" });
  }

  const shown = Math.round(clamp(pos, first, last));
  const year = String(shown);
  /* the latest milestone the count has reached */
  let active = 0;
  years.forEach((y, i) => {
    if (y <= shown) active = i;
  });

  return (
    <>
      {/* the year, each digit rolling on its own, and the milestone it has reached */}
      <div aria-hidden className="flex flex-1 flex-col items-center justify-center text-center">
        <p className="yd-read text-[clamp(8rem,17vw,17rem)] font-medium tracking-[-0.05em] text-accent tabular-nums">
          {year.split("").map((d, i) => (
            <Digit key={i} d={d} />
          ))}
        </p>
        <p key={active} className="yd-note mt-6 min-h-[3lh] max-w-lg text-2xl leading-snug font-medium text-white">
          {milestones[active].text}
        </p>
      </div>

      {/* the ruler, running under a fixed mark */}
      <div ref={ruler} aria-hidden className="yd-ruler">
        <div className="yd-track">
          {ticks.map((t) => (
            <span
              key={t.k}
              className="yd-tick"
              data-kind={t.kind}
              style={{
                transform: `translateX(${t.x.toFixed(2)}px) scaleY(${(0.55 + 0.45 * t.f).toFixed(3)})`,
                opacity: 0.18 + 0.82 * t.f,
              }}
            />
          ))}
          {ticks
            .filter((t) => t.kind === "year")
            .map((t) => (
              <span
                key={`l${t.k}`}
                className="yd-label tabular-nums"
                style={{ transform: `translateX(${t.x.toFixed(2)}px) translateX(-50%)`, opacity: 0.15 + 0.85 * t.f }}
              >
                {t.k / PER_YEAR}
              </span>
            ))}
        </div>
        <span className="yd-mark" />
      </div>

      <style>{`
        .yd-read { display: flex; line-height: 1; }

        /* a digit rolls through a window that FADES rather than clips.
           Each cell is 1.5em for a 1em line, the digit centred in it, so
           at rest the neighbours sit wholly outside the window; the mask
           takes the top and bottom quarter-em to nothing, so a digit on
           the move leaves and arrives through a fade, never an edge. The
           negative margin keeps the line box at 1em. */
        /* The year is set tight (-0.05em). Letter-spacing would shrink each
           window below its digit and clip the round ones (0, 3), so the
           digits keep their full width and the windows overlap instead. */
        .yd-col {
          display: inline-block;
          height: 1.5em;
          margin: -0.25em -0.025em;
          overflow: hidden;
          letter-spacing: 0;
          mask-image: linear-gradient(transparent, #000 30%, #000 70%, transparent);
        }
        .yd-strip {
          display: flex;
          flex-direction: column;
          transition: transform 420ms cubic-bezier(0.24, 1.34, 0.38, 1);
        }
        .yd-strip > span { height: 1.5em; line-height: 1.5em; }

        /* and it smears a little while it rolls */
        .yd-strip[data-flip="a"] { animation: yd-blur-a 360ms ease-out; }
        .yd-strip[data-flip="b"] { animation: yd-blur-b 360ms ease-out; }

        .yd-ruler {
          position: relative;
          height: 72px;
          /* the ruler fades out at both ends, like a wheel turning away */
          mask-image: linear-gradient(90deg, transparent, #000 22%, #000 78%, transparent);
        }
        .yd-track { position: absolute; left: 50%; top: 0; bottom: 0; }
        .yd-tick {
          position: absolute;
          left: -1px;
          top: 8px;
          width: 2px;
          height: 10px;
          border-radius: 1px;
          background: #fff;
          transform-origin: 50% 0;
        }
        .yd-tick[data-kind="half"] { height: 19px; }
        .yd-tick[data-kind="year"] { height: 30px; }
        .yd-label {
          position: absolute;
          left: 0;
          top: 46px;
          font-size: 14px;
          white-space: nowrap;
          color: rgb(255 255 255 / 0.6);
        }
        /* the fixed mark the ruler runs under */
        .yd-mark {
          position: absolute;
          left: 50%;
          top: 2px;
          width: 3px;
          height: 38px;
          margin-left: -1.5px;
          border-radius: 2px;
          background: var(--color-accent);
        }

        /* the milestone line arrives with a short lift and fade */
        @keyframes yd-note { from { opacity: 0; transform: translateY(12px); } to { opacity: 1; transform: none; } }
        .yd-note { animation: yd-note 500ms cubic-bezier(0.22, 1, 0.36, 1) both; }

        @keyframes yd-blur-a { from { filter: blur(4px); } to { filter: blur(0); } }
        @keyframes yd-blur-b { from { filter: blur(4px); } to { filter: blur(0); } }

        @media (prefers-reduced-motion: reduce) {
          .yd-strip { transition: none; }
          .yd-strip[data-flip] { animation: none; }
          .yd-note { animation: none; }
        }
      `}</style>
    </>
  );
}
