/**
 * Decorative hero visual: "behind every screen is a person".
 * Three phone-shaped cards showing real DS campaign themes. Pure CSS — no images,
 * so it costs almost nothing to load. Swap for consented photography later if wanted.
 */
const screens = [
  {
    tag: "#ተስፋ_ተወለደ",
    en: "Hope is born",
    meta: "Campus Christmas",
    bg: "linear-gradient(160deg,#1d4e80,#12355b 60%,#0e1a2b)",
    shift: "translate-y-8 -rotate-3",
  },
  {
    tag: "#በደም_የተጻፈ_ፍቅር",
    en: "Love written in blood",
    meta: "Tesfa Easter 2026",
    bg: "linear-gradient(160deg,#e3a92b,#b9761a 55%,#6b3d0b)",
    shift: "-translate-y-2",
  },
  {
    tag: "#የማይጠፋ_ተስፋ",
    en: "Hope that never fades",
    meta: "New Year 2026",
    bg: "linear-gradient(160deg,#2f6b4f,#1f4c38 60%,#0e2a1f)",
    shift: "translate-y-10 rotate-3",
  },
];

export function HeroVisual() {
  return (
    <div aria-hidden className="relative mx-auto w-full max-w-lg select-none pb-16 pt-4">
      <div className="absolute inset-x-6 inset-y-10 rounded-[2.5rem] bg-gradient-to-br from-primary/15 via-accent/20 to-transparent blur-2xl" />
      <div className="relative flex items-start justify-center gap-2 px-2 sm:gap-4 sm:px-0">
        {screens.map((s) => (
          <div
            key={s.tag}
            className={`w-[30%] max-w-40 rounded-[1.4rem] border border-foreground/10 bg-card p-2 shadow-[0_24px_60px_-20px_rgb(14_26_43/0.35)] sm:p-2.5 ${s.shift}`}
          >
            <div className="mx-auto mb-2 h-1 w-8 rounded-full bg-foreground/10" />
            <div
              className="flex aspect-[9/14] flex-col justify-end rounded-2xl p-3 text-white"
              style={{ background: s.bg }}
            >
              <p lang="am" className="text-[0.7rem] font-semibold leading-snug [overflow-wrap:anywhere] sm:text-sm">
                {s.tag}
              </p>
              <p className="mt-1 text-[0.68rem] leading-snug text-white/80 sm:text-xs">{s.en}</p>
            </div>
            <p className="mt-2 px-1 text-[0.65rem] font-medium text-muted-foreground sm:text-[0.7rem]">{s.meta}</p>
          </div>
        ))}
      </div>
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border bg-card px-4 py-2 text-sm font-medium shadow-sm">
        Behind every screen is a person
      </div>
    </div>
  );
}
