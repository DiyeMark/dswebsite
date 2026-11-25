import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { Container } from "./container";

type CtaBandProps = {
  title: string;
  text?: string;
  primary: { label: string; href: string };
  secondary?: { label: string; href: string };
};

export function CtaBand({ title, text, primary, secondary }: CtaBandProps) {
  return (
    <section className="py-16 sm:py-20">
      <Container>
        <div className="flex flex-col items-start gap-6 rounded-2xl bg-primary px-7 py-10 text-primary-foreground sm:px-12 sm:py-14 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <h2 className="text-2xl font-semibold sm:text-3xl">{title}</h2>
            {text && <p className="mt-3 text-primary-foreground/80">{text}</p>}
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href={primary.href} className={buttonVariants({ variant: "accent", size: "lg" })}>
              {primary.label}
            </Link>
            {secondary && (
              <Link
                href={secondary.href}
                className={buttonVariants({
                  variant: "outline",
                  size: "lg",
                  className: "border-white/30 text-primary-foreground hover:bg-white/10",
                })}
              >
                {secondary.label}
              </Link>
            )}
          </div>
        </div>
      </Container>
    </section>
  );
}
