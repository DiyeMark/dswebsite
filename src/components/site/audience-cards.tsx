import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { audiences } from "@/content/work";

/** One card per audience, each with its own verb-first action. */
export function AudienceCards() {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {audiences.map((a) => (
        <Link
          key={a.title}
          href={a.href}
          className="group flex flex-col rounded-xl border border-white/15 bg-white/5 p-6 transition-colors hover:bg-white/10"
        >
          <h3 className="text-lg font-semibold">{a.title}</h3>
          <p className="mt-2 text-[0.95rem] leading-relaxed text-primary-foreground/75">{a.text}</p>
          <span className="mt-auto inline-flex items-center gap-1.5 pt-6 text-sm font-semibold text-accent">
            {a.cta}
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
          </span>
        </Link>
      ))}
    </div>
  );
}
