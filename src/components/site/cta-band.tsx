"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import hills from "@/assets/images/photos/hills.png";
import { buttonVariants } from "@/components/ui/button";
import { Container } from "./container";

/** Smooth (eased) fade from clear to the footer colour, #0a0a0a. */
const HILLS_FADE = `linear-gradient(to bottom, rgb(10 10 10 / 0.000) 0.0%, rgb(10 10 10 / 0.011) 6.2%, rgb(10 10 10 / 0.043) 12.5%, rgb(10 10 10 / 0.092) 18.8%, rgb(10 10 10 / 0.156) 25.0%, rgb(10 10 10 / 0.232) 31.2%, rgb(10 10 10 / 0.316) 37.5%, rgb(10 10 10 / 0.407) 43.8%, rgb(10 10 10 / 0.500) 50.0%, rgb(10 10 10 / 0.593) 56.2%, rgb(10 10 10 / 0.684) 62.5%, rgb(10 10 10 / 0.768) 68.8%, rgb(10 10 10 / 0.844) 75.0%, rgb(10 10 10 / 0.908) 81.2%, rgb(10 10 10 / 0.957) 87.5%, rgb(10 10 10 / 0.989) 93.8%, rgb(10 10 10 / 1.000) 100.0%)`;

type CtaBandProps = {
  title: string;
  /** Optional source line under the title, e.g. a Bible reference. */
  cite?: string;
  text?: string;
  primary: { label: string; href: string };
  secondary?: { label: string; href: string };
};

/**
 * Closing call to action: white sky over rolling green hills. As the section
 * scrolls in, the line and buttons rise from behind the hills into the sky
 * (the hills are a cut-out layer in front of the text). It is the last thing
 * on the page, so the footer is uncovered underneath it as it scrolls away.
 * Reduced motion: the text simply sits in the sky.
 */
export function CtaBand({ title, cite, text, primary, secondary }: CtaBandProps) {
  const section = useRef<HTMLElement>(null);
  const copy = useRef<HTMLDivElement>(null);
  const actions = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = section.current;
    const c = copy.current;
    const a = actions.current;
    if (!el || !c || !a || !window.matchMedia("(prefers-reduced-motion: no-preference)").matches) return;
    let frame = 0;
    const update = () => {
      const vh = window.innerHeight;
      const r = el.getBoundingClientRect();
      // the stage is pinned while the section scrolls by: 0 at the start of the pin, 1 at its end
      const p = Math.min(1, Math.max(0, -r.top / Math.max(1, r.height - vh)));
      const t = Math.min(1, p / 0.6); // the line rises over the first 60% of the pin
      const e = 1 - Math.pow(1 - t, 3);
      c.style.transform = `translate3d(0, ${((1 - e) * 62).toFixed(2)}vh, 0)`;
      const b = Math.min(1, Math.max(0, (p - 0.55) / 0.25)); // then the buttons
      a.style.opacity = b.toFixed(3);
      a.style.transform = `translateY(${((1 - b) * 16).toFixed(1)}px)`;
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
    <section ref={section} className="relative h-[220svh] bg-white text-foreground motion-reduce:h-svh">
      {/* Pinned stage: white sky, the line rising from behind the hills */}
      <div className="sticky top-0 isolate flex h-svh overflow-hidden">
      {/* Copy, behind the hills */}
      <div ref={copy} className="relative z-0 w-full pt-[14vh] will-change-transform sm:pt-[16vh]">
        <Container className="text-center">
          <h2 className="mx-auto max-w-5xl text-5xl leading-[0.95] font-medium tracking-[-0.04em] sm:text-7xl lg:text-8xl">
            {title}
          </h2>
          {cite && (
            <p className="mt-5 text-sm font-semibold tracking-[0.14em] text-primary uppercase sm:text-base">{cite}</p>
          )}
          {text && <p className="mx-auto mt-6 max-w-xl text-lg text-muted-foreground sm:text-xl">{text}</p>}
          <div ref={actions} className="mt-10 flex flex-wrap justify-center gap-3">
            <Link href={primary.href} className={buttonVariants({ variant: "accent", size: "xl" })}>
              {primary.label}
            </Link>
            {secondary && (
              <Link
                href={secondary.href}
                className={buttonVariants({
                  variant: "outline",
                  size: "xl",
                  className: "border-0 bg-foreground/5 hover:bg-foreground/10",
                })}
              >
                {secondary.label}
              </Link>
            )}
          </div>
        </Container>
      </div>

      {/* Hills, in front of the copy; the sky above them is transparent */}
      <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-[38%] min-h-[220px]">
        <Image src={hills} alt="" fill sizes="100vw" placeholder="blur" className="object-cover object-top" />
        {/* The grass fades into the footer's black, so there is no hard edge */}
        <div aria-hidden className="absolute inset-x-0 bottom-0 h-[55%]" style={{ backgroundImage: HILLS_FADE }} />
      </div>
      </div>
    </section>
  );
}
