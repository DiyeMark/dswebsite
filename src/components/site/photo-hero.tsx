import { Children, type ReactNode } from "react";
import Image from "next/image";
import type { Media } from "@/content/media";
import { Container } from "./container";

/**
 * Full-screen photo hero for inner pages: eyebrow, a two-line title (second
 * line gold) rising from masks, a short intro and optional buttons, all at
 * the bottom left. The header turns light over it: add the page's path to
 * `isHome` in header-shell.tsx. Mark the main photo `priority`.
 *
 * The motion runs once the site loader has finished (html[data-loaded]) and
 * on every visit within the site, because it uses animations, not transitions.
 *
 * Pass `backdrop` instead of a photo for a white hero with something live
 * behind the words (the campus map): dark words, the second line navy, as
 * on the other white heroes. The words let clicks through to the map
 * there, so add buttons to such a hero only with pointer-events back on.
 * Leave that page out of `isHome`.
 */
export function PhotoHero({
  eyebrow,
  lines,
  intro,
  photo,
  position = "center",
  backdrop,
  children,
}: {
  eyebrow?: string;
  lines: [string, string];
  intro?: string;
  photo?: Media;
  /** fills the hero instead of the photo, on navy */
  backdrop?: ReactNode;
  /** object-position of the photo, e.g. "center 30%" */
  position?: string;
  children?: ReactNode;
}) {
  return (
    <section
      className={`relative isolate -mt-[var(--header-h)] flex h-svh min-h-[36rem] items-end overflow-hidden ${backdrop ? "bg-white text-foreground" : "bg-[#0a0a0a] text-white"}`}
    >
      <style>{CSS}</style>
      {backdrop ? (
        <div className="absolute inset-0 -z-20">{backdrop}</div>
      ) : (
        photo && (
          <div className="hero-media ph-media absolute inset-0 -z-20">
            <Image
              src={photo.src}
              alt={photo.alt}
              fill
              priority
              sizes="100vw"
              placeholder="blur"
              className="object-cover"
              style={{ objectPosition: position }}
            />
          </div>
        )
      )}
      {/* shades keep the words readable: dark over a photo, a white wash from the bottom left over a backdrop */}
      {backdrop ? (
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_70%_55%_at_0%_100%,#fff_35%,rgb(255_255_255/0.75)_60%,transparent_100%)]" />
      ) : (
        <>
          <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-[75%] bg-gradient-to-t from-[#0a0a0a]/90 via-[#0a0a0a]/55 to-transparent" />
          <div aria-hidden className="absolute inset-x-0 top-0 -z-10 h-36 bg-gradient-to-b from-[#0a0a0a]/50 to-transparent" />
          {/* a soft shade from the left, behind the words */}
          <div aria-hidden className="pointer-events-none absolute inset-y-0 left-0 -z-10 w-full bg-gradient-to-r from-[#0a0a0a]/60 via-[#0a0a0a]/25 to-transparent sm:w-3/4" />
        </>
      )}
      <Container className={`w-full pb-14 sm:pb-20 ${backdrop ? "pointer-events-none" : ""}`}>
        {eyebrow && (
          <p className="ph-rise mb-5 text-sm font-semibold tracking-[0.14em] text-accent uppercase" style={{ "--i": 0 } as React.CSSProperties}>
            {eyebrow}
          </p>
        )}
        <h1 className="max-w-5xl text-5xl leading-[0.98] font-medium sm:text-6xl lg:text-8xl">
          <span className="ph-line" style={{ "--i": 0 } as React.CSSProperties}>
            <span>{lines[0]}</span>
          </span>
          <span className={`ph-line ${backdrop ? "text-primary" : "text-accent"}`} style={{ "--i": 1 } as React.CSSProperties}>
            <span>{lines[1]}</span>
          </span>
        </h1>
        {intro && (
          <p className={`ph-rise mt-7 max-w-xl text-lg leading-relaxed sm:text-xl ${backdrop ? "text-muted-foreground" : "text-white/85"}`} style={{ "--i": 1 } as React.CSSProperties}>
            {intro}
          </p>
        )}
        {Children.toArray(children).length > 0 && (
          <div className="ph-rise mt-9 flex flex-wrap gap-3" style={{ "--i": 2 } as React.CSSProperties}>
            {children}
          </div>
        )}
      </Container>
    </section>
  );
}

const CSS = `
@keyframes ph-zoom { from { transform: scale(1.08); } to { transform: none; } }
@keyframes ph-line { from { transform: translateY(110%); } to { transform: none; } }
@keyframes ph-rise { from { opacity: 0; transform: translateY(18px); } to { opacity: 1; transform: none; } }
.ph-line { display: block; padding-bottom: 0.12em; margin-bottom: -0.12em; clip-path: inset(-0.6em -0.6em 0 -0.6em); }
.ph-line > span { display: block; }
@media (prefers-reduced-motion: no-preference) {
  html[data-loaded] .ph-media { animation: ph-zoom 1.8s cubic-bezier(0.22, 1, 0.36, 1) both; }
  html[data-loaded] .ph-line > span { animation: ph-line 1.1s cubic-bezier(0.22, 1, 0.36, 1) both; animation-delay: calc(0.35s + var(--i, 0) * 0.14s); }
  html[data-loaded] .ph-rise { animation: ph-rise 0.9s cubic-bezier(0.22, 1, 0.36, 1) both; animation-delay: calc(0.2s + var(--i, 0) * 0.45s); }
}
`;
