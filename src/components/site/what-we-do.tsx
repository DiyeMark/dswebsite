"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "iconoir-react";
import { pillars, type Pillar } from "@/content/work";
import { pillarStats } from "@/content/impact";
import { photos, posters, screens, toolPosters, type Media } from "@/content/media";
import { Container } from "./container";
import { cn } from "@/lib/utils";
import { ProgressiveBlur } from "./progressive-blur";

/**
 * Six pictures per pillar, shown as a 2-column stack that scrolls past the pinned text.
 * `label` shows on hover: the campaign (content), the event (community) or the product (innovation).
 * `position` is where a picture is anchored when its frame crops it (the
 * homepage's tall panel trims a 4:5 poster's sides): "left" keeps the words.
 */
export const gallery: Record<Pillar["id"], { media: Media; label: string; position?: string }[]> = {
  content: [
    { media: posters.christmasWord, label: "Tesfa Christmas, John 1:14" },
    { media: posters.hopePsalm23, label: "Tesfa, Psalm 23" },
    { media: posters.easter2025Yamesih, label: "Ya Mesih, Easter 2025" },
    { media: posters.misikrNegn2023, label: "Misikr Negn 2023" },
    { media: posters.campusEaster2024, label: "Campus Easter 2024, #16DaysChallenge" },
    { media: posters.easter2026Risen, label: "Tesfa Easter 2026" },
  ],
  community: [
    { media: photos.campusSummit2026, label: "National Campus DS Leaders Summit 2026" },
    { media: photos.churchTraining, label: "Digital Strategy training at a local church" },
    { media: photos.garaBootcamp2026, label: "Gara Missional Bootcamp 2026" },
    { media: photos.summitPrayer2025, label: "National Campus DS Leaders Summit 2025" },
    { media: photos.trainingSession, label: "Digital Purity and Digital Parenting training" },
    { media: photos.campusRetreat2023, label: "National DS Campus Leaders Retreat 2023" },
  ],
  innovation: [
    { media: toolPosters.yotor, label: "Yotor church management", position: "left center" },
    { media: toolPosters.myfellow, label: "MyFellow", position: "left center" },
    { media: photos.hackaddis2025, label: "#HACKADDIS 2025" },
    { media: photos.gmis2025, label: "GMIS developers meetup 2025" },
    { media: screens.yotorSite, label: "Yotor" },
    { media: photos.gmisPanel2025, label: "GMIS panel discussion 2025" },
  ],
};

/**
 * Caption across the bottom of a picture over a soft, progressive blur
 * (stronger at the very bottom, fading out upward). Shows on hover on desktop,
 * always on touch screens.
 */
function Caption({ label, always }: { label: string; always?: boolean }) {
  return (
    <span
      aria-hidden
      className={
        "pointer-events-none absolute inset-x-0 bottom-0 h-16 " +
        (always ? "" : "opacity-0 transition-opacity duration-300 ease-out group-hover/pic:opacity-100")
      }
    >
      <ProgressiveBlur />
      <span
        className={
          "absolute inset-x-4 bottom-3 text-[0.85rem] leading-snug font-semibold text-white " +
          (always ? "" : "translate-y-1 transition-transform duration-300 ease-out group-hover/pic:translate-y-0")
        }
      >
        {label}
      </span>
    </span>
  );
}

const pad = (n: number) => String(n).padStart(2, "0");
const PER_PILLAR = 6;

/**
 * "What we do": on wide screens the pillar title (left) and its details (right) stay
 * pinned while the pictures scroll through the middle; whichever pillar's pictures are
 * in the centre of the screen sets the text. On phones each pillar is a simple block.
 */
export function WhatWeDo() {
  const [active, setActive] = useState(0);
  const groups = useRef<(HTMLDivElement | null)[]>([]);
  const pics = useRef<HTMLDivElement[]>([]);
  const activeRef = useRef(0);
  const updateRef = useRef<() => void>(() => {});

  // The current pillar's pictures simply scroll. Pictures of the other pillars fade
  // with their distance from the middle of the screen, so the previous pillar fades
  // away as you move on and the next one fades in as it arrives.
  useEffect(() => {
    if (!window.matchMedia("(prefers-reduced-motion: no-preference)").matches) return;
    let frame = 0;
    const update = () => {
      const vh = window.innerHeight;
      pics.current.forEach((el, idx) => {
        if (!el) return;
        if (Math.floor(idx / PER_PILLAR) === activeRef.current) {
          el.style.opacity = "1";
          el.style.transform = "none";
          return;
        }
        const r = el.getBoundingClientRect();
        const d = Math.abs(r.top + r.height / 2 - vh / 2) / (vh / 2); // 0 centre, 1 edge
        const o = d < 0.45 ? 1 : Math.max(0, 1 - (d - 0.45) / 0.5);
        el.style.opacity = o.toFixed(3);
        el.style.transform = `scale(${(0.94 + 0.06 * o).toFixed(3)})`;
      });
    };
    updateRef.current = update;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.index));
        }
      },
      { rootMargin: "-48% 0px -48% 0px" },
    );
    groups.current.forEach((g) => g && io.observe(g));
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    activeRef.current = active;
    updateRef.current();
  }, [active]);

  const p = pillars[active];
  const stat = pillarStats[p.id];

  return (
    <section aria-labelledby="what-we-do" className="py-20 sm:py-28">
      <Container>
        <h2 id="what-we-do" className="sr-only">
          What we do: content, community and innovation
        </h2>
        {/* Wide screens: pinned text either side, pictures scroll through the middle */}
        <div className="hidden lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1.35fr)_minmax(0,0.85fr)] lg:gap-12 xl:gap-16">
          <div>
            <div className="sticky top-[22vh]" aria-hidden>
              <p className="flex items-center gap-3 text-xl font-semibold tracking-[-0.01em] text-primary">
                <span className="h-6 w-1.5 rounded-full bg-accent" />
                What we do
                <span className="ml-1 text-base font-medium tabular-nums text-muted-foreground">
                  {pad(active + 1)} / {pad(pillars.length)}
                </span>
              </p>
              <div key={p.id} className="wwd-swap mt-6">
                <p className="text-6xl leading-[0.98] font-medium tracking-[-0.03em] xl:text-7xl">{p.name}.</p>
                <p className="mt-3 text-3xl leading-tight font-normal tracking-[-0.02em] text-muted-foreground xl:text-4xl">
                  {p.plainTitle}
                </p>
              </div>
              <Link
                href={`/our-work#${p.id}`}
                tabIndex={-1}
                className="mt-10 inline-flex h-12 items-center gap-2 rounded-full bg-primary px-6 font-medium text-primary-foreground transition-colors hover:bg-primary/90"
              >
                Explore {p.name.toLowerCase()} <ArrowRight className="size-4" aria-hidden />
              </Link>
            </div>
          </div>

          <div>
            {pillars.map((pillar, i) => (
              <div
                key={pillar.id}
                ref={(el) => {
                  groups.current[i] = el;
                }}
                data-index={i}
                className="grid grid-cols-2 gap-5 pb-28 last:pb-0"
              >
                <div className="sr-only">
                  <h3>
                    {pillar.name}: {pillar.plainTitle}
                  </h3>
                  <p>{pillar.summary}</p>
                  <Link href={`/our-work#${pillar.id}`}>Explore {pillar.name.toLowerCase()}</Link>
                </div>
                {gallery[pillar.id].map(({ media: m, label }, j) => (
                  <div
                    key={j}
                    ref={(el) => {
                      if (el) pics.current[i * PER_PILLAR + j] = el;
                    }}
                    className="group/pic relative aspect-[4/5] overflow-hidden rounded-xl bg-muted transition-[opacity,transform] duration-500 ease-out will-change-[opacity,transform]"
                  >
                    <Image
                      src={m.src}
                      alt={m.alt}
                      fill
                      sizes="(min-width: 1024px) 22vw, 50vw"
                      placeholder="blur"
                      className="object-cover transition-transform duration-500 ease-out group-hover/pic:scale-[1.03]"
                    />
                    <Caption label={label} />
                  </div>
                ))}
              </div>
            ))}
          </div>

          <div>
            <div className="sticky top-[22vh] flex gap-6" aria-hidden>
              <div key={p.id} className="wwd-swap min-w-0 flex-1">
                <p className="text-[1.05rem] leading-relaxed text-foreground">{p.summary}</p>
                <ul className="mt-6 space-y-2 text-sm text-muted-foreground">
                  {p.highlights.map((h) => (
                    <li key={h.title} className="flex gap-2">
                      <span className="mt-2 size-1 shrink-0 rounded-full bg-primary" />
                      {h.title}
                    </li>
                  ))}
                </ul>
                <p className="mt-8 text-5xl font-medium tracking-[-0.03em] text-primary tabular-nums">{stat.value}</p>
                <p className="mt-1 text-sm text-muted-foreground">{stat.label}</p>
              </div>
              {/* progress: one segment per pillar */}
              <div className="flex flex-col gap-2 pt-1">
                {pillars.map((pl, i) => (
                  <span
                    key={pl.id}
                    className={cn("w-[3px] rounded-full transition-all duration-500", i === active ? "h-14 bg-primary" : "h-8 bg-foreground/15")}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Phones and tablets: one block per pillar */}
        <div className="lg:hidden">
          <p className="flex items-center gap-3 text-xl font-semibold text-primary">
            <span className="h-6 w-1.5 rounded-full bg-accent" />
            What we do
          </p>
          <div className="mt-8 space-y-16">
            {pillars.map((pillar, i) => (
              <div key={pillar.id}>
                <p className="text-sm font-medium tabular-nums text-muted-foreground">
                  {pad(i + 1)} / {pad(pillars.length)}
                </p>
                <h3 className="mt-2 text-5xl leading-none font-medium tracking-[-0.03em]">{pillar.name}.</h3>
                <p className="mt-2 text-2xl leading-tight text-muted-foreground">{pillar.plainTitle}</p>
                <p className="mt-4 text-foreground/85">{pillar.summary}</p>
                <div className="mt-6 grid grid-cols-2 gap-3">
                  {gallery[pillar.id].slice(0, 4).map(({ media: m, label }, j) => (
                    <div key={j} className="relative aspect-[4/5] overflow-hidden rounded-xl bg-muted">
                      <Image src={m.src} alt={m.alt} fill sizes="50vw" placeholder="blur" className="object-cover" />
                      <Caption label={label} always />
                    </div>
                  ))}
                </div>
                <p className="mt-6 text-4xl font-medium tracking-[-0.03em] text-primary">{pillarStats[pillar.id].value}</p>
                <p className="text-sm text-muted-foreground">{pillarStats[pillar.id].label}</p>
                <Link href={`/our-work#${pillar.id}`} className="mt-5 inline-flex items-center gap-1.5 font-medium text-primary">
                  Explore {pillar.name.toLowerCase()} <ArrowRight className="size-4" aria-hidden />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
