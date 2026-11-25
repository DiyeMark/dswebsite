import Image from "next/image";
import type { Media } from "@/content/media";
import { cn } from "@/lib/utils";
import { Container } from "./container";

type PageHeroProps = {
  eyebrow?: string;
  title: string;
  intro?: string;
  image?: Media;
  children?: React.ReactNode;
};

/** Header block for inner pages: short copy, optional photo. */
export function PageHero({ eyebrow, title, intro, image, children }: PageHeroProps) {
  return (
    <section className="border-b bg-gradient-to-b from-muted/70 to-background pt-14 pb-12 sm:pt-20 sm:pb-16">
      <Container className={cn(image && "grid grid-cols-1 items-center gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-14")}>
        <div className="max-w-3xl">
          {eyebrow && (
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.14em] text-primary/80">{eyebrow}</p>
          )}
          <h1 className="text-4xl font-semibold leading-[1.1] sm:text-5xl">{title}</h1>
          {intro && <p className="mt-5 text-lg leading-relaxed text-muted-foreground sm:text-xl">{intro}</p>}
          {children && <div className="mt-8 flex flex-wrap gap-3">{children}</div>}
        </div>
        {image && (
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-muted shadow-[0_24px_60px_-24px_rgb(14_26_43/0.35)]">
            <Image
              src={image.src}
              alt={image.alt}
              fill
              preload
              sizes="(min-width: 1024px) 45vw, 100vw"
              placeholder="blur"
              className="object-cover"
            />
          </div>
        )}
      </Container>
    </section>
  );
}
