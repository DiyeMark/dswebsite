import Link from "next/link";
import { ArrowRight, Layers, Users, Cpu } from "lucide-react";
import { pillars } from "@/content/work";
import { pillarStats } from "@/content/impact";

const icons = { content: Layers, community: Users, innovation: Cpu };

/** Content · Community · Innovation — the three strategic pillars, each with one proof number. */
export function PillarCards() {
  return (
    <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
      {pillars.map((p) => {
        const Icon = icons[p.id];
        const stat = pillarStats[p.id];
        return (
          <Link
            key={p.id}
            href={`/our-work#${p.id}`}
            className="group flex flex-col rounded-xl border bg-card p-7 transition-shadow duration-300 hover:shadow-[0_12px_40px_-12px_rgb(14_26_43/0.18)]"
          >
            <span className="grid size-11 place-items-center rounded-lg bg-secondary text-primary">
              <Icon className="size-5" aria-hidden />
            </span>
            <h3 className="mt-6 text-xl font-semibold">{p.name}</h3>
            <p className="mt-2 leading-relaxed text-muted-foreground">{p.summary}</p>
            <div className="mt-auto pt-8">
              <p className="text-3xl font-semibold tracking-tight">{stat.value}</p>
              <p className="mt-1 text-sm text-muted-foreground">{stat.label}</p>
              <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-primary">
                Explore {p.name.toLowerCase()}
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
              </span>
            </div>
          </Link>
        );
      })}
    </div>
  );
}
