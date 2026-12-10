"use client";

import { Container } from "./container";
import { PhotoRow } from "./photo-row";
import { CountUp, EASE_OUT, MaskWords, useInView } from "./motion";
import type { Programme } from "@/content/programmes";
import { cn } from "@/lib/utils";

/**
 * Sections for the programme pages under Our Work (bootcamp, campus movement,
 * hackathons), built from the site's patterns:
 * - figures: one band of four joined cells, numbers count up in brand blue
 * - editions: navy band with its pattern, joined white cells (tag, title, when,
 *   a counted figure, the tracks or projects as pills)
 * - features: photo-led rows that zig-zag
 * - cards: gold band with its pattern, joined white cards (quotes or teams)
 */

function Eyebrow({ children, className }: { children: React.ReactNode; className?: string }) {
  return <p className={cn("text-sm font-semibold tracking-[0.14em] text-primary/80 uppercase", className)}>{children}</p>;
}

export function ProgrammeFigures({ figures }: { figures: Programme["figures"] }) {
  const [ref, shown] = useInView<HTMLDListElement>();
  return (
    <section aria-label="In numbers" className="py-20 sm:py-28">
      <Container>
        <Eyebrow>In numbers</Eyebrow>
        <dl ref={ref} className="mt-8 grid grid-cols-1 overflow-hidden rounded-md bg-muted sm:grid-cols-2 lg:grid-cols-4">
          {figures.map((f, i) => (
            <div
              key={f.label}
              className={cn(
                "flex flex-col-reverse justify-end p-7 sm:p-8",
                i > 0 && "border-t border-foreground/10 sm:border-t-0",
                i % 2 === 1 && "sm:border-l",
                i >= 2 && "sm:border-t lg:border-t-0",
                i === 2 && "lg:border-l",
              )}
            >
              <dt className="mt-3 text-base leading-snug font-semibold text-muted-foreground">{f.label}</dt>
              <dd className="text-5xl leading-none font-semibold tracking-[-0.03em] text-primary tabular-nums xl:text-6xl">
                <CountUp value={f.value} run={shown} delay={i * 120} />
              </dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}

export function ProgrammeEditions({ editions }: { editions: Programme["editions"] }) {
  const [ref, shown] = useInView<HTMLDivElement>();
  const [band, bandShown] = useInView<HTMLDivElement>();
  const n = editions.items.length;
  return (
    <section aria-labelledby="editions-title" className="pattern-navy bg-primary py-24 text-primary-foreground sm:py-32">
      <Container>
        <div ref={ref}>
          <p className="text-sm font-semibold tracking-[0.14em] text-accent uppercase">{editions.eyebrow}</p>
          <h2 id="editions-title" className="mt-4 max-w-3xl text-4xl leading-[1.02] font-medium sm:text-6xl">
            <MaskWords text={editions.title} show={shown} />
          </h2>
        </div>

        <div ref={band} className={cn("mt-12 grid overflow-hidden rounded-md bg-white text-foreground sm:mt-16 md:grid-cols-2", n === 3 ? "xl:grid-cols-3" : "xl:grid-cols-4")}>
          {editions.items.map((e, i) => (
            <div
              key={`${e.tag}-${e.title}`}
              className={cn(
                "flex flex-col border-foreground/10 p-7 transition-[opacity,translate] duration-700 sm:p-8 motion-reduce:transition-none",
                !bandShown && "translate-y-6 opacity-0",
                i > 0 && "border-t md:border-t-0",
                i % 2 === 1 && "md:border-l",
                i >= 2 && "md:border-t xl:border-t-0",
                i > 0 && "xl:border-l",
              )}
              style={{ transitionTimingFunction: EASE_OUT, transitionDelay: bandShown ? `${i * 110}ms` : "0ms" }}
            >
              <span className="w-fit rounded-full bg-accent px-3 py-1 text-sm font-semibold text-accent-foreground tabular-nums">{e.tag}</span>
              <h3 className="mt-5 text-2xl leading-tight font-semibold xl:min-h-[2lh]">{e.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{e.when}</p>
              <p className="mt-8">
                <span className="block text-4xl font-semibold tracking-[-0.03em] text-primary tabular-nums sm:text-5xl">
                  <CountUp value={e.figure.value} run={bandShown} delay={200 + i * 110} />
                </span>
                <span className="mt-2 block text-base leading-snug font-semibold text-muted-foreground">{e.figure.label}</span>
              </p>
              {e.chips && (
                <ul className="mt-auto flex flex-wrap gap-2 pt-8">
                  {e.chips.map((c) => (
                    <li key={c} className="rounded-full bg-muted px-3 py-1.5 text-sm font-medium">
                      {c}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

export function ProgrammeFeatures({ features }: { features: Programme["features"] }) {
  const [ref, shown] = useInView<HTMLDivElement>();
  return (
    <section aria-labelledby="features-title" className="py-24 sm:py-32">
      <Container>
        <div ref={ref}>
          <Eyebrow>{features.eyebrow}</Eyebrow>
          <h2 id="features-title" className="mt-4 max-w-3xl text-4xl leading-[1.02] font-medium sm:text-6xl">
            <MaskWords text={features.title} show={shown} />
          </h2>
        </div>
        <div className="mt-16 space-y-20 sm:mt-20 sm:space-y-28">
          {features.items.map((f, i) => (
            <PhotoRow key={f.title} index={i} title={f.title} text={f.text} photo={f.photo} flip={i % 2 === 1}>
              {f.chips && (
                <ul className="mt-6 flex flex-wrap gap-2">
                  {f.chips.map((c) => (
                    <li key={c} className="rounded-full bg-muted px-3.5 py-1.5 text-sm font-medium">
                      {c}
                    </li>
                  ))}
                </ul>
              )}
            </PhotoRow>
          ))}
        </div>
      </Container>
    </section>
  );
}

export function ProgrammeCards({ cards }: { cards: Programme["cards"] }) {
  const [head, headShown] = useInView<HTMLDivElement>();
  const [ref, shown] = useInView<HTMLUListElement>("0px 0px -10% 0px");
  const n = cards.items.length;
  return (
    <section aria-labelledby="cards-title" className="pattern-gold overflow-hidden bg-accent py-24 text-foreground sm:py-32">
      <Container>
        <div ref={head}>
          <p className="text-sm font-semibold tracking-[0.14em] uppercase">{cards.eyebrow}</p>
          <h2 id="cards-title" className="mt-4 max-w-3xl text-4xl leading-[1.02] font-medium sm:text-6xl">
            <MaskWords text={cards.title} show={headShown} />
          </h2>
        </div>

        <ul
          ref={ref}
          className={cn(
            "mt-12 grid grid-cols-1 overflow-hidden rounded-md sm:mt-16",
            n === 4 ? "sm:grid-cols-2 lg:grid-cols-4" : n === 3 ? "lg:grid-cols-3" : "lg:grid-cols-2",
          )}
        >
          {cards.items.map((c, i) => (
            <li
              key={c.who + i}
              className={cn(
                "flex flex-col justify-between bg-white p-7 sm:min-h-64 sm:p-8",
                i > 0 && "border-t border-foreground/10 lg:border-t-0 lg:border-l",
                n === 4 && i % 2 === 1 && "sm:border-l",
                n === 4 && i === 1 && "sm:border-t-0",
              )}
              style={{
                transform: shown ? "none" : "translateX(100vw)",
                transition: `transform 1300ms ${EASE_OUT} ${i * 100}ms`,
              }}
            >
              {cards.kind === "quotes" ? (
                <>
                  <span aria-hidden className="block text-6xl leading-[0.6] font-medium text-accent">“</span>
                  <blockquote className="mt-6 text-xl leading-snug font-medium sm:text-2xl">{c.text}</blockquote>
                  <p className="mt-8 text-sm font-semibold text-muted-foreground">{c.who}</p>
                </>
              ) : (
                <>
                  <span className="text-sm font-semibold text-foreground/55 tabular-nums">0{i + 1}</span>
                  <div className="mt-10">
                    <h3 className="text-2xl leading-tight font-semibold">{c.title}</h3>
                    <p className="mt-1 text-sm font-semibold text-muted-foreground">{c.who}</p>
                    <p className="mt-4 leading-relaxed">{c.text}</p>
                  </div>
                </>
              )}
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
