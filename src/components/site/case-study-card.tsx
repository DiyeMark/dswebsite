import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { CaseStudy } from "@/content/case-studies";
import { cn } from "@/lib/utils";

export function CaseStudyCard({ study, featured = false }: { study: CaseStudy; featured?: boolean }) {
  const shown = featured ? study.results : study.results.slice(0, 1);
  return (
    <Link
      href={`/impact/${study.slug}`}
      className={cn(
        "group flex h-full flex-col overflow-hidden rounded-xl border bg-card transition-shadow duration-300 hover:shadow-[0_12px_40px_-12px_rgb(14_26_43/0.18)]",
        featured && "lg:flex-row",
      )}
    >
      {study.image && (
        <div className={cn("relative aspect-[16/9] overflow-hidden bg-muted", featured && "lg:aspect-auto lg:w-2/5")}>
          <Image
            src={study.image.src}
            alt={study.image.alt}
            fill
            sizes={featured ? "(min-width: 1024px) 40vw, 100vw" : "(min-width: 768px) 50vw, 100vw"}
            placeholder="blur"
            className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
        </div>
      )}
      <div className={cn("flex flex-1 flex-col p-7", featured && "lg:p-10")}>
        <p className="text-sm font-medium text-primary/80">{study.kicker}</p>
        <h3 className={featured ? "mt-3 text-2xl font-semibold sm:text-3xl" : "mt-2 text-xl font-semibold"}>{study.title}</h3>
        <p className="mt-2 text-sm text-muted-foreground">With {study.partners.join(", ")}</p>
        <dl className={cn("mt-auto grid gap-4 pt-7", featured ? "grid-cols-2 sm:grid-cols-4" : "grid-cols-1")}>
          {shown.map((r) => (
            <div key={r.label} className="flex flex-col-reverse border-t-2 border-accent pt-3">
              <dt className="text-sm text-muted-foreground">{r.label}</dt>
              <dd className="text-2xl font-semibold tracking-tight sm:text-3xl">{r.value}</dd>
            </div>
          ))}
        </dl>
        <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-primary">
          Read the story
          <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
        </span>
      </div>
    </Link>
  );
}
