import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { reports } from "@/content/movements";

/** One card per year. Links go to the Impact page until public report PDFs exist. */
export function ReportCards() {
  return (
    <ul className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-5">
      {reports.map((r) => (
        <li key={r.year} className="h-full">
          <Link href={r.href ?? "/impact"} className="group flex h-full flex-col overflow-hidden rounded-xl border bg-card">
            <div className="relative aspect-[4/3] overflow-hidden bg-muted">
              <Image
                src={r.photo.src}
                alt={r.photo.alt}
                fill
                sizes="(min-width: 1024px) 20vw, (min-width: 768px) 33vw, 50vw"
                placeholder="blur"
                className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
              />
              <span className="absolute left-3 top-3 rounded-md bg-primary px-2.5 py-1 text-lg font-semibold text-primary-foreground">
                {r.year}
              </span>
            </div>
            <div className="flex flex-1 flex-col p-4">
              <p className="text-xs font-medium uppercase tracking-[0.1em] text-muted-foreground">{r.headline}</p>
              <ul className="mt-2 space-y-0.5 text-sm font-medium">
                {r.stats.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
              <span className="mt-auto inline-flex pt-3 items-center gap-1 text-sm font-medium text-primary">
                Read <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden />
              </span>
            </div>
          </Link>
        </li>
      ))}
    </ul>
  );
}
