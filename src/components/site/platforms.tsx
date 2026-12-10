"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowUpRight } from "iconoir-react";
import { productGroups, type Product } from "@/content/products";
import { productLogos } from "@/content/product-logos";
import { Container } from "./container";
import { cn } from "@/lib/utils";

/** The journey: three steps, each with its platforms in order. */
const STEPS = (["share", "walk", "grow"] as const).map((id) => {
  const g = productGroups.find((x) => x.id === id)!;
  return { id, title: g.homeTitle, intro: g.intro, items: g.items };
});
/** One colour per step, used for its dot, number and card labels. */
const STEP_COLOR = ["bg-accent", "bg-warm", "bg-success"];

/**
 * Platforms as one journey (after the "Our advantages" pattern): on the left a
 * heading that stays in view, the three steps with the current one marked (each
 * links to its step), and a line that fills as you scroll; on the right, each
 * step's heading stays pinned at the top while its cards scroll under it.
 */
export function Platforms({ page = false }: { page?: boolean } = {}) {
  // on its own page (/platforms) the heading is the page's h1
  const Heading = page ? "h1" : "h2";
  const listRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLSpanElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const list = listRef.current;
    const bar = barRef.current;
    if (!list || !bar) return;
    let frame = 0;
    const update = () => {
      const r = list.getBoundingClientRect();
      const mid = window.innerHeight * 0.55;
      const p = Math.min(1, Math.max(0, (mid - r.top) / r.height));
      bar.style.transform = `scaleX(${p.toFixed(4)})`;
      // the step of the card crossing the middle of the screen
      const blocks = list.querySelectorAll<HTMLElement>("[data-step]");
      let step = 0;
      blocks.forEach((c) => {
        if (c.getBoundingClientRect().top < mid) step = Number(c.dataset.step);
      });
      setActive(step);
    };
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

  return (
    <section aria-labelledby="platforms-title" className={page ? "pt-10 pb-20 sm:pt-16 sm:pb-28" : "py-20 sm:py-28"}>
      <Container>
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          {/* Left: stays in view while the cards scroll */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-[calc(var(--header-h)+3rem)]">
              <p className="mb-3 text-sm font-semibold uppercase tracking-[0.14em] text-primary/80">Our platforms</p>
              <Heading id="platforms-title" className="text-4xl leading-[1.05] font-semibold tracking-[-0.03em] sm:text-5xl">
                One journey, from a first question to a growing faith
              </Heading>

              <ol className="mt-10 hidden space-y-1 lg:block">
                {STEPS.map((st, i) => (
                  <li key={st.id}>
                    <a
                      href={`#step-${st.id}`}
                      aria-current={i === active ? "step" : undefined}
                      className={cn(
                        "flex items-center gap-3 py-1 text-xl font-semibold transition-colors duration-300 hover:text-foreground",
                        i === active ? "text-foreground" : "text-muted-foreground",
                      )}
                    >
                      <span
                        aria-hidden
                        className={cn(
                          "size-2.5 rounded-full transition-all duration-300",
                          i === active ? cn(STEP_COLOR[i], "scale-125") : "bg-foreground/20",
                        )}
                      />
                      <span className="text-sm font-medium tabular-nums">0{i + 1}</span>
                      {st.title}
                      <span className="text-sm font-medium text-muted-foreground tabular-nums">({st.items.length})</span>
                    </a>
                  </li>
                ))}
              </ol>

              <span aria-hidden className="mt-10 hidden h-0.5 w-full overflow-hidden rounded-full bg-muted lg:block">
                <span ref={barRef} className="block h-full origin-left bg-primary" style={{ transform: "scaleX(0)" }} />
              </span>
            </div>
          </div>

          {/* Right: the three steps, each with its own heading, then its platforms */}
          <div ref={listRef} className="space-y-14 lg:col-span-7">
            {STEPS.map((st, i) => (
              <section key={st.id} id={`step-${st.id}`} data-step={i} aria-labelledby={`step-${st.id}-title`} className="scroll-mt-28">
                {/* Desktop: pinned at the top while this step's cards scroll under it; the
                    white strip above covers the gap when the navbar hides. */}
                <header className="relative z-10 mb-2 flex items-start gap-4 bg-background pt-5 pb-5 lg:sticky lg:before:absolute lg:before:inset-x-0 lg:before:bottom-full lg:before:h-[var(--header-h)] lg:before:bg-background lg:top-[var(--header-h)]">
                  <span
                    className={cn(
                      "grid size-11 shrink-0 place-items-center rounded-full text-base font-semibold text-white tabular-nums",
                      STEP_COLOR[i],
                      i === 0 && "text-accent-foreground",
                    )}
                  >
                    0{i + 1}
                  </span>
                  <div>
                    <h3 id={`step-${st.id}-title`} className="text-2xl leading-tight font-semibold tracking-[-0.02em] sm:text-3xl">
                      {st.title}
                    </h3>
                    <p className="mt-1 text-muted-foreground">{st.intro}</p>
                  </div>
                </header>
                <ol className="space-y-2">
                  {st.items.map((p) => (
                    <li key={p.name}>
                      <PlatformCard product={p} />
                    </li>
                  ))}
                </ol>
              </section>
            ))}
          </div>
        </div>

      </Container>
    </section>
  );
}

function PlatformCard({ product: p }: { product: Product }) {
  const logo = productLogos[p.name];
  const name = p.name.replace("The Mentor Ministry (TMM)", "The Mentor Ministry");
  const body = (
    <div className="grid content-start gap-5 rounded-2xl bg-muted p-7 transition-colors duration-300 group-hover:bg-[#ececec] sm:h-64 sm:p-9 xl:h-52 xl:grid-cols-[1.1fr_1fr] xl:content-center xl:items-center xl:gap-6">
      <div>
        <div className="flex items-center gap-4">
          <span className="grid size-12 shrink-0 place-items-center">
            {logo ? (
              <Image src={logo} alt="" sizes="48px" className="size-full object-contain" />
            ) : (
              <span className="grid size-12 place-items-center rounded-xl bg-white text-sm font-bold text-primary">{p.name.slice(0, 2)}</span>
            )}
          </span>
          <h4 className="text-2xl leading-tight font-semibold tracking-[-0.02em] sm:text-3xl">
            {name}
            {p.status !== "Live" && (
              <span className="ml-2 inline-block translate-y-[-0.2em] rounded-full bg-accent px-2 py-0.5 align-middle text-xs font-semibold tracking-normal text-accent-foreground">
                Soon
              </span>
            )}
          </h4>
        </div>
      </div>
      <div className="flex items-end justify-between gap-4 xl:items-center">
        <p className="text-base leading-relaxed text-muted-foreground">{p.description}</p>
        {p.href && (
          <ArrowUpRight
            className="size-5 shrink-0 text-muted-foreground transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary"
            aria-hidden
          />
        )}
      </div>
    </div>
  );
  return p.href ? (
    <a href={p.href} className="group block rounded-2xl outline-none focus-visible:ring-2 focus-visible:ring-primary/40">
      {body}
    </a>
  ) : (
    <div className="group">{body}</div>
  );
}

