import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { CaseStudy } from "@/content/case-studies";

export function CaseStudyCard({ study, featured = false }: { study: CaseStudy; featured?: boolean }) {
  const lead = study.results[0];
  return (
    <Link
      href={`/impact/${study.slug}`}
      className={
        "group flex h-full flex-col rounded-xl border bg-card p-7 transition-shadow duration-300 hover:shadow-[0_12px_40px_-12px_rgb(14_26_43/0.18)]" +
        (featured ? " lg:flex-row lg:gap-12 lg:p-10" : "")
      }
    >
      <div className="flex-1">
        <p className="text-sm font-medium text-primary/80">{study.kicker}</p>
        <h3 className={featured ? "mt-3 text-2xl font-semibold sm:text-3xl" : "mt-3 text-xl font-semibold"}>
          {study.title}
        </h3>
        <p className="mt-3 leading-relaxed text-muted-foreground">{study.summary}</p>
        <p className="mt-4 text-sm text-muted-foreground">With {study.partners.join(", ")}</p>
      </div>
      <div className={featured ? "mt-8 lg:mt-0 lg:w-64 lg:border-l lg:pl-10" : "mt-8"}>
        {(featured ? study.results : [lead]).map((r) => (
          <div key={r.label} className="mb-4 last:mb-0">
            <p className="text-3xl font-semibold tracking-tight">{r.value}</p>
            <p className="text-sm text-muted-foreground">{r.label}</p>
          </div>
        ))}
        <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-primary">
          Read the case study
          <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
        </span>
      </div>
    </Link>
  );
}
