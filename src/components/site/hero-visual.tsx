import Image from "next/image";
import { posters } from "@/content/media";

/**
 * Hero visual: three phones showing real DS campaign posters —
 * "behind every screen is a person".
 */
const screens = [
  { poster: posters.christmas2025Joy, meta: "Christmas 2025", shift: "translate-y-8 -rotate-3" },
  { poster: posters.easter2026Love, meta: "Easter 2026", shift: "-translate-y-2" },
  { poster: posters.campusChristmasHope, meta: "Campus Christmas", shift: "translate-y-10 rotate-3" },
];

export function HeroVisual() {
  return (
    <div className="relative mx-auto w-full max-w-lg select-none pb-16 pt-4">
      <div aria-hidden className="absolute inset-x-6 inset-y-10 rounded-[2.5rem] bg-gradient-to-br from-primary/15 via-accent/25 to-transparent blur-2xl" />
      <div className="relative flex items-start justify-center gap-2 px-2 sm:gap-4 sm:px-0">
        {screens.map((s) => (
          <figure
            key={s.meta}
            className={`w-[30%] max-w-40 rounded-[1.4rem] border border-foreground/10 bg-card p-2 shadow-[0_24px_60px_-20px_rgb(14_26_43/0.35)] sm:p-2.5 ${s.shift}`}
          >
            <div aria-hidden className="mx-auto mb-2 h-1 w-8 rounded-full bg-foreground/10" />
            <div className="relative aspect-[9/14] overflow-hidden rounded-2xl bg-muted">
              <Image
                src={s.poster.src}
                alt={s.poster.alt}
                fill
                sizes="(min-width: 1024px) 160px, 30vw"
                placeholder="blur"
                className="object-cover"
              />
            </div>
            <figcaption className="mt-2 px-1 text-[0.65rem] font-medium text-muted-foreground sm:text-[0.7rem]">
              {s.meta}
            </figcaption>
          </figure>
        ))}
      </div>
      <p className="absolute bottom-0 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border bg-card px-4 py-2 text-sm font-medium shadow-sm">
        Behind every screen is a person
      </p>
    </div>
  );
}
