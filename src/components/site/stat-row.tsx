import Link from "next/link";
import { cn } from "@/lib/utils";
import type { Stat } from "@/content/impact";

type StatRowProps = { stats: Stat[]; period?: string; howWeCountHref?: string; className?: string };

/** Impact numbers as real text (never images), with their period and a "how we count" link. */
export function StatRow({ stats, period, howWeCountHref, className }: StatRowProps) {
  return (
    <div className={className}>
      <dl className="grid grid-cols-2 gap-x-6 gap-y-8 lg:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="border-t-2 border-accent pt-4">
            <dt className="sr-only">{s.label}</dt>
            <dd>
              <span className="block text-4xl font-semibold tracking-tight sm:text-5xl">{s.value}</span>
              <span className="mt-2 block text-sm leading-snug text-muted-foreground sm:text-base">{s.label}</span>
            </dd>
          </div>
        ))}
      </dl>
      {(period || howWeCountHref) && (
        <p className={cn("mt-6 text-sm text-muted-foreground")}>
          {period}
          {period && howWeCountHref && " · "}
          {howWeCountHref && (
            <Link href={howWeCountHref} className="underline underline-offset-4 hover:text-foreground">
              How we count
            </Link>
          )}
        </p>
      )}
    </div>
  );
}
