"use client";

import type { ReactNode } from "react";
import Image from "next/image";
import type { Media } from "@/content/media";
import { EASE_IN_OUT, EASE_OUT, MaskWords, Rise, useInView } from "./motion";
import { cn } from "@/lib/utils";

/**
 * Photo on one side, words on the other. When the row scrolls into view the
 * photo is uncovered from its outside edge while settling from a slight zoom,
 * the number and words rise, and the title comes up word by word.
 * Alternate `flip` between rows so the photos zig-zag.
 */
export function PhotoRow({
  index,
  title,
  text,
  photo,
  flip = false,
  children,
}: {
  index: number;
  title: string;
  text: string;
  photo: Media;
  flip?: boolean;
  children?: ReactNode;
}) {
  const [ref, shown] = useInView<HTMLDivElement>();
  return (
    <div ref={ref} className="grid grid-cols-1 items-center gap-8 md:grid-cols-2 md:gap-16">
      <div
        className={cn("relative aspect-[4/3] overflow-hidden rounded-md bg-muted", flip && "md:order-2")}
        style={{
          clipPath: shown ? "inset(0 0 0 0 round 6px)" : flip ? "inset(0 0 0 100% round 6px)" : "inset(0 100% 0 0 round 6px)",
          transition: `clip-path 1100ms ${EASE_IN_OUT}`,
        }}
      >
        <Image
          src={photo.src}
          alt={photo.alt}
          fill
          sizes="(min-width: 768px) 50vw, 100vw"
          placeholder="blur"
          className="object-cover transition-transform duration-[1400ms]"
          style={{ transform: shown ? "none" : "scale(1.12)", transitionTimingFunction: EASE_OUT }}
        />
      </div>
      <div>
        <Rise show={shown} delay={200}>
          <span className="text-sm font-semibold text-foreground/55 tabular-nums">{String(index + 1).padStart(2, "0")}</span>
        </Rise>
        <h3 className="mt-4 text-4xl leading-[1.02] font-semibold sm:text-5xl">
          <MaskWords text={title} show={shown} delay={260} />
        </h3>
        <Rise show={shown} delay={450}>
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-muted-foreground">{text}</p>
          {children}
        </Rise>
      </div>
    </div>
  );
}
