/**
 * The verse, drawn. A field of gold grains (the harvest) sways like wheat in
 * a breeze; a few navy dots among them are the workers; one dashed circle is
 * an open place that pulses, labelled "You?", and links to the form.
 * Pure SVG and CSS (no JavaScript). Purely illustrative: no data.
 */

const COLS = 16;
const ROWS = 10;
const GAP = 30;
const R = 6.5;
/** where the few workers stand (col, row) */
const WORKERS = new Set(["2,2", "11,1", "6,5", "14,6", "3,8"]);
/** the open place */
const OPEN = { c: 9, r: 7 };

export function HarvestField() {
  const W = COLS * GAP;
  const H = ROWS * GAP;
  const grains: { x: number; y: number; d: number; kind: "grain" | "worker" }[] = [];
  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      if (c === OPEN.c && r === OPEN.r) continue;
      grains.push({
        x: c * GAP + GAP / 2 + (r % 2 ? GAP / 4 : 0),
        y: r * GAP + GAP / 2,
        d: c * 0.06 + r * 0.035,
        kind: WORKERS.has(`${c},${r}`) ? "worker" : "grain",
      });
    }
  }
  const ox = OPEN.c * GAP + GAP / 2 + (OPEN.r % 2 ? GAP / 4 : 0);
  const oy = OPEN.r * GAP + GAP / 2;

  return (
    <figure className="hf relative">
      <style>{CSS}</style>
      <svg viewBox={`0 0 ${W + GAP / 4} ${H}`} className="w-full" role="img" aria-label="A field of gold grains with only a few blue workers among them, and one open place">
        {grains.map((g, i) =>
          g.kind === "worker" ? (
            <g key={i} className="hf-worker" style={{ "--d": `${g.d}s` } as React.CSSProperties}>
              <circle cx={g.x} cy={g.y} r={R + 2.5} className="fill-primary" />
            </g>
          ) : (
            <circle
              key={i}
              cx={g.x}
              cy={g.y}
              r={R}
              className="hf-grain fill-accent"
              style={{ "--d": `${g.d}s` } as React.CSSProperties}
            />
          ),
        )}
        <g className="hf-open">
          <circle cx={ox} cy={oy} r={R + 9} className="hf-ring fill-none stroke-primary" strokeWidth={2} strokeDasharray="4 4" />
          <circle cx={ox} cy={oy} r={R + 2.5} className="hf-core fill-primary/0 stroke-primary" strokeWidth={2} />
        </g>
      </svg>

      {/* the label for the open place, linking to the form */}
      <a
        href="#choose"
        className="hf-you absolute rounded-full bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground shadow-[0_10px_24px_-10px_rgb(18_53_91/0.6)] transition-colors hover:bg-primary/90"
        style={{ left: `${((ox + 26) / (W + GAP / 4)) * 100}%`, top: `${((oy - 18) / H) * 100}%` }}
      >
        You?
      </a>

      <figcaption className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted-foreground">
        <span className="inline-flex items-center gap-2">
          <span aria-hidden className="size-3 rounded-full bg-accent" /> The harvest
        </span>
        <span className="inline-flex items-center gap-2">
          <span aria-hidden className="size-3 rounded-full bg-primary" /> The workers
        </span>
        <span className="inline-flex items-center gap-2">
          <span aria-hidden className="size-3 rounded-full border-2 border-dashed border-primary" /> A place for you
        </span>
      </figcaption>
    </figure>
  );
}

const CSS = `
.hf-grain, .hf-worker, .hf-ring, .hf-core { transform-box: fill-box; transform-origin: center; }
@keyframes hf-in { from { opacity: 0; transform: scale(0); } to { opacity: 1; transform: none; } }
@keyframes hf-sway { 0%, 100% { transform: translate(0, 0); } 50% { transform: translate(2.5px, -2.5px); } }
@keyframes hf-pulse { 0% { transform: scale(0.85); opacity: 1; } 100% { transform: scale(1.5); opacity: 0; } }
@keyframes hf-you { 0% { opacity: 0; transform: translateY(8px) scale(0.6) rotate(-10deg); } 70% { opacity: 1; transform: scale(1.1) rotate(-4deg); } 100% { opacity: 1; transform: rotate(-6deg); } }
.hf-you { transform: rotate(-6deg); }
@media (prefers-reduced-motion: no-preference) {
  html[data-loaded] .hf-grain {
    animation: hf-in 600ms cubic-bezier(0.34, 1.56, 0.64, 1) both, hf-sway 3.2s ease-in-out infinite;
    animation-delay: calc(0.2s + var(--d)), calc(1.4s + var(--d));
  }
  html[data-loaded] .hf-worker { animation: hf-in 700ms cubic-bezier(0.34, 1.56, 0.64, 1) both; animation-delay: calc(0.6s + var(--d)); }
  html[data-loaded] .hf-ring { animation: hf-pulse 1.8s ease-out 1.6s infinite; }
  html[data-loaded] .hf-you { animation: hf-you 700ms cubic-bezier(0.34, 1.56, 0.64, 1) 1.5s both; }
}
`;
