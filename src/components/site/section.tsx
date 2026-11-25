import { cn } from "@/lib/utils";
import { Container } from "./container";

type SectionProps = {
  id?: string;
  eyebrow?: string;
  title?: string;
  intro?: string;
  tone?: "default" | "muted" | "primary";
  className?: string;
  children?: React.ReactNode;
};

const tones = {
  default: "",
  muted: "bg-muted/60",
  primary: "bg-primary text-primary-foreground",
};

export function Section({ id, eyebrow, title, intro, tone = "default", className, children }: SectionProps) {
  return (
    <section id={id} className={cn("scroll-mt-24 py-16 sm:py-24", tones[tone], className)}>
      <Container>
        {(eyebrow || title || intro) && (
          <header className="mb-10 max-w-2xl sm:mb-14">
            {eyebrow && (
              <p
                className={cn(
                  "mb-3 text-sm font-semibold uppercase tracking-[0.14em]",
                  tone === "primary" ? "text-accent" : "text-primary/80",
                )}
              >
                {eyebrow}
              </p>
            )}
            {title && <h2 className="text-3xl font-semibold leading-tight sm:text-4xl">{title}</h2>}
            {intro && (
              <p
                className={cn(
                  "mt-4 text-lg leading-relaxed",
                  tone === "primary" ? "text-primary-foreground/80" : "text-muted-foreground",
                )}
              >
                {intro}
              </p>
            )}
          </header>
        )}
        {children}
      </Container>
    </section>
  );
}
