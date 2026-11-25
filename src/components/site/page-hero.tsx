import { Container } from "./container";

type PageHeroProps = { eyebrow?: string; title: string; intro?: string; children?: React.ReactNode };

/** Header block for inner pages: short, calm, lots of space. */
export function PageHero({ eyebrow, title, intro, children }: PageHeroProps) {
  return (
    <section className="border-b bg-gradient-to-b from-muted/70 to-background pt-14 pb-12 sm:pt-20 sm:pb-16">
      <Container>
        <div className="max-w-3xl">
          {eyebrow && (
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.14em] text-primary/80">{eyebrow}</p>
          )}
          <h1 className="text-4xl font-semibold leading-[1.1] sm:text-5xl">{title}</h1>
          {intro && <p className="mt-5 text-lg leading-relaxed text-muted-foreground sm:text-xl">{intro}</p>}
          {children && <div className="mt-8 flex flex-wrap gap-3">{children}</div>}
        </div>
      </Container>
    </section>
  );
}
