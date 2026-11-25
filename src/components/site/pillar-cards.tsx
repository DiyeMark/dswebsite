import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { pillars } from "@/content/work";
import { pillarStats } from "@/content/impact";
import { photos, posters, screens } from "@/content/media";

/** What we do — three image-led cards in plain language. */
export function PillarCards() {
  return (
    <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
      {pillars.map((p) => {
        const stat = pillarStats[p.id];
        return (
          <Link
            key={p.id}
            href={`/our-work#${p.id}`}
            className="group flex flex-col overflow-hidden rounded-xl border bg-card transition-shadow duration-300 hover:shadow-[0_12px_40px_-12px_rgb(14_26_43/0.22)]"
          >
            <div className="relative aspect-[4/3] overflow-hidden bg-muted">
              <PillarImage id={p.id} />
              <span className="absolute left-4 top-4 rounded-full bg-background/90 px-3 py-1 text-xs font-semibold uppercase tracking-[0.12em] text-primary">
                {p.name}
              </span>
            </div>
            <div className="flex flex-1 flex-col p-6">
              <h3 className="text-xl font-semibold leading-snug">{p.plainTitle}</h3>
              <div className="mt-auto flex items-end justify-between gap-4 pt-6">
                <div>
                  <p className="text-2xl font-semibold tracking-tight">{stat.value}</p>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                </div>
                <ArrowRight className="size-5 shrink-0 text-primary transition-transform group-hover:translate-x-1" aria-hidden />
              </div>
            </div>
          </Link>
        );
      })}
    </div>
  );
}

const sizes = "(min-width: 768px) 33vw, 100vw";

function PillarImage({ id }: { id: "content" | "community" | "innovation" }) {
  if (id === "content") {
    // A strip of three real campaign posters.
    const strip = [posters.easter2026Risen, posters.christmas2025Light, posters.easter2025Crown];
    return (
      <div className="grid h-full grid-cols-3 gap-1">
        {strip.map((p) => (
          <div key={p.alt} className="relative h-full">
            <Image src={p.src} alt={p.alt} fill sizes="(min-width: 768px) 11vw, 33vw" placeholder="blur" className="object-cover transition-transform duration-500 group-hover:scale-[1.03]" />
          </div>
        ))}
      </div>
    );
  }
  const img = id === "community" ? photos.campusSummit2025 : screens.yotorApp;
  return (
    <Image src={img.src} alt={img.alt} fill sizes={sizes} placeholder="blur" className="object-cover transition-transform duration-500 group-hover:scale-[1.03]" />
  );
}
