"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check } from "iconoir-react";
import { trainingPackages } from "@/content/training";
import { toolPosters } from "@/content/media";
import { site } from "@/content/site";
import { Container } from "./container";
import { CountUp, EASE_IN_OUT, EASE_OUT, MaskWords, Rise, useInView } from "./motion";
import { cn } from "@/lib/utils";

/* ------------------------------------------------------------------ */
/* Training: nine packages in one joined band                           */
/* ------------------------------------------------------------------ */

const MOST_REQUESTED = "Digital Purity";

export function TrainingMenu() {
  const [ref, shown] = useInView<HTMLUListElement>();
  return (
    <section id="training" aria-labelledby="training-title" className="scroll-mt-16 py-24 sm:py-32">
      <Container>
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm font-semibold tracking-[0.14em] text-primary/80 uppercase">Training</p>
            <h2 id="training-title" className="mt-4 text-4xl leading-[1.02] font-medium sm:text-6xl">
              Nine trainings, one goal
            </h2>
          </div>
          <p className="max-w-sm text-lg text-muted-foreground">In your church, on campus or online.</p>
        </div>

        <ul ref={ref} className="mt-12 grid grid-cols-1 overflow-hidden rounded-md bg-muted sm:mt-16 sm:grid-cols-2 lg:grid-cols-3">
          {trainingPackages.map((t, i) => (
            <li
              key={t.name}
              className={cn(
                "border-foreground/10",
                i > 0 && "border-t",
                i === 1 && "sm:border-t-0",
                i % 2 === 1 && "sm:border-l",
                i < 3 && "lg:border-t-0",
                i % 3 !== 0 && "lg:border-l",
                i % 3 === 0 && "lg:border-l-0",
                i >= 3 && "lg:border-t",
              )}
            >
              <Rise show={shown} delay={i * 60} className="h-full">
                <div className="group flex h-full min-h-60 flex-col p-7 transition-colors duration-300 hover:bg-primary hover:text-primary-foreground sm:p-8">
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-sm font-semibold text-foreground/60 tabular-nums transition-colors group-hover:text-accent">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    {t.name === MOST_REQUESTED && (
                      <span className="rounded-full bg-accent px-3 py-1 text-xs font-semibold text-foreground">Most requested</span>
                    )}
                  </div>
                  <h3 className="mt-8 text-2xl leading-tight font-semibold">{t.name}</h3>
                  <p className="mt-1 text-sm font-semibold text-primary transition-colors group-hover:text-accent">{t.audience}</p>
                  <p className="mt-3 text-muted-foreground transition-colors group-hover:text-white/75">{t.text}</p>
                </div>
              </Rise>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* How a training starts: three steps                                   */
/* ------------------------------------------------------------------ */

const STEPS = [
  { title: "Tell us about your church", text: "Two minutes, one short form." },
  { title: "We call you back", text: "Within three working days." },
  { title: "We train your people", text: "In your church, on campus or online." },
];

export function TrainingSteps() {
  const [ref, shown] = useInView<HTMLOListElement>();
  return (
    <section aria-labelledby="steps-title" className="bg-muted py-20 sm:py-24">
      <Container>
        <h2 id="steps-title" className="text-sm font-semibold tracking-[0.14em] text-primary/80 uppercase">
          How it starts
        </h2>
        <ol ref={ref} className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-6">
          {STEPS.map((s, i) => (
            <li key={s.title} className="relative">
              {/* the line that joins the steps draws across */}
              {i < STEPS.length - 1 && (
                <span
                  aria-hidden
                  className="absolute top-7 left-16 hidden h-px origin-left bg-primary/25 md:block"
                  style={{
                    right: "-1.5rem",
                    transform: shown ? "none" : "scaleX(0)",
                    transition: `transform 900ms ${EASE_IN_OUT} ${300 + i * 250}ms`,
                  }}
                />
              )}
              <Rise show={shown} delay={i * 250}>
                <span className="grid size-14 place-items-center rounded-full bg-primary text-xl font-semibold text-primary-foreground">{i + 1}</span>
                <h3 className="mt-5 text-2xl font-semibold">{s.title}</h3>
                <p className="mt-1 text-muted-foreground">{s.text}</p>
              </Rise>
            </li>
          ))}
        </ol>
        <Link
          href="/partner#church"
          className="mt-12 inline-flex h-12 items-center gap-2 rounded-full bg-primary px-6 font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
        >
          Request training <ArrowRight className="size-4" aria-hidden />
        </Link>
      </Container>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Yotor on navy                                                        */
/* ------------------------------------------------------------------ */

const FEATURES = [
  "Members, families and spiritual journeys",
  "Ministry teams and home fellowships",
  "Messages by SMS, Telegram and WhatsApp",
  "Tithes, offerings, budgets and payroll",
  "HR, assets and reports for denominations",
  "Web, Android and iOS",
];

export function YotorBand() {
  const [ref, shown] = useInView<HTMLDivElement>();
  const [feat, featShown] = useInView<HTMLUListElement>();
  return (
    <section id="yotor" aria-labelledby="yotor-title" className="pattern-navy scroll-mt-16 overflow-hidden bg-primary py-24 text-primary-foreground sm:py-32">
      <Container>
        <div ref={ref} className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="text-sm font-semibold tracking-[0.14em] text-accent uppercase">
              Yotor · <span lang="am">ዮቶር</span>
            </p>
            <h2 id="yotor-title" className="mt-4 text-4xl leading-[1.04] font-medium sm:text-5xl xl:text-6xl">
              <MaskWords text="Lead your people, not your spreadsheets." show={shown} step={45} />
            </h2>
            <dl className="mt-10 grid grid-cols-2 gap-6">
              {[
                { value: "289", label: "Churches use Yotor" },
                { value: "876", label: "Leaders and staff on it" },
              ].map((s, i) => (
                <div key={s.label} className="flex flex-col-reverse justify-end border-t border-white/15 pt-4">
                  <dt className="mt-2 text-white/75">{s.label}</dt>
                  <dd className="text-5xl leading-none font-semibold tracking-[-0.03em] text-accent tabular-nums sm:text-6xl">
                    <CountUp value={s.value} run={shown} delay={300 + i * 150} />
                  </dd>
                </div>
              ))}
            </dl>
            <div className="mt-10 flex flex-wrap gap-3">
              <a
                href={site.links.yotor}
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-12 items-center gap-2 rounded-full bg-accent px-6 font-semibold text-foreground transition-colors hover:bg-accent/90"
              >
                Try Yotor <ArrowUpRight className="size-4" aria-hidden />
              </a>
              <Link
                href="/impact/yotor"
                className="inline-flex h-12 items-center gap-2 rounded-full bg-white/15 px-6 font-semibold text-white backdrop-blur transition-colors hover:bg-white/25"
              >
                Read the story
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div
              // the Yotor poster, whole (4:5), beside the words
              className="relative mx-auto aspect-[4/5] w-full max-w-md overflow-hidden rounded-md bg-white/10 lg:mr-0"
              style={{
                clipPath: shown ? "inset(0 0 0 0 round 6px)" : "inset(0 0 0 100% round 6px)",
                transition: `clip-path 1100ms ${EASE_IN_OUT} 200ms`,
              }}
            >
              <Image
                src={toolPosters.yotor.src}
                alt={toolPosters.yotor.alt}
                fill
                sizes="(min-width: 1024px) 28rem, 100vw"
                placeholder="blur"
                className="object-cover transition-transform duration-[1400ms]"
                style={{ transform: shown ? "none" : "scale(1.1)", transitionTimingFunction: EASE_OUT, transitionDelay: "200ms" }}
              />
            </div>
          </div>
        </div>

        <ul ref={feat} className="mt-16 grid grid-cols-1 overflow-hidden rounded-md bg-white/[0.06] sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((f, i) => (
            <li
              key={f}
              className={cn(
                "border-white/10",
                i > 0 && "border-t",
                i === 1 && "sm:border-t-0",
                i % 2 === 1 && "sm:border-l",
                i < 3 && "lg:border-t-0",
                i % 3 !== 0 && "lg:border-l",
                i % 3 === 0 && "lg:border-l-0",
                i >= 3 && "lg:border-t",
              )}
            >
              <Rise show={featShown} delay={i * 70} className="flex items-start gap-3 p-6">
                <Check className="mt-0.5 size-5 shrink-0 text-accent" strokeWidth={2.2} aria-hidden />
                <span className="text-lg">{f}</span>
              </Rise>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
