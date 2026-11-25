import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { productGroups } from "@/content/products";
import { screens } from "@/content/media";
import { site } from "@/content/site";

const groupStyle: Record<string, { dot: string; tile: string }> = {
  share: { dot: "bg-accent", tile: "bg-accent/15 text-foreground" },
  walk: { dot: "bg-warm", tile: "bg-warm/12 text-warm" },
  grow: { dot: "bg-success", tile: "bg-success/12 text-success" },
  equip: { dot: "bg-primary", tile: "bg-primary/10 text-primary" },
};

function initials(name: string) {
  const words = name.replace(/\(.*\)/, "").trim().split(/\s+/);
  return (words.length > 1 ? words[0][0] + words[1][0] : name.slice(0, 2)).toUpperCase();
}

/** Every DS platform on one screen, grouped by the journey they serve. */
export function Platforms() {
  return (
    <div>
      <ol className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {productGroups.map((g, i) => {
          const style = groupStyle[g.id];
          return (
            <li key={g.id} className="flex flex-col rounded-xl border bg-card p-5">
              <div className="flex items-center gap-2.5">
                <span className={`size-2.5 rounded-full ${style.dot}`} aria-hidden />
                <span className="text-xs font-semibold uppercase tracking-[0.12em] text-muted-foreground">Step {i + 1}</span>
              </div>
              <h3 className="mt-2 text-lg font-semibold">{g.homeTitle}</h3>
              <ul className="mt-4 space-y-3">
                {g.items.map((p) => (
                  <li key={p.name} className="flex items-center gap-3">
                    <span
                      aria-hidden
                      className={`grid size-9 shrink-0 place-items-center rounded-lg text-[0.7rem] font-bold ${style.tile}`}
                    >
                      {initials(p.name)}
                    </span>
                    <span className="min-w-0 leading-tight">
                      <span className="block text-[0.95rem] font-medium">
                        {p.name}
                        {p.status !== "Live" && (
                          <span className="ml-1.5 rounded-full bg-muted px-1.5 py-0.5 align-middle text-[0.65rem] font-medium text-muted-foreground">
                            Coming soon
                          </span>
                        )}
                      </span>
                      <span className="block text-sm text-muted-foreground">{p.tagline}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </li>
          );
        })}
      </ol>

      <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-2">
        <Showcase
          title="Yotor"
          text="Church management used by 289 churches"
          href={site.links.yotor}
          image={screens.yotorApp}
        />
        <Showcase
          title="MyFellow"
          text="Helps new students find a fellowship on campus"
          href="https://myfellow.et"
          image={screens.myfellow}
        />
      </div>

      <Link href="/resources" className="mt-8 inline-flex items-center gap-1.5 font-medium text-primary hover:underline">
        Explore all platforms <ArrowRight className="size-4" aria-hidden />
      </Link>
    </div>
  );
}

function Showcase({ title, text, href, image }: { title: string; text: string; href: string; image: { src: import("next/image").StaticImageData; alt: string } }) {
  return (
    <a href={href} className="group block overflow-hidden rounded-xl border bg-card">
      <div className="border-b bg-muted/60 px-4 py-2.5">
        <div className="flex gap-1.5" aria-hidden>
          <span className="size-2.5 rounded-full bg-foreground/15" />
          <span className="size-2.5 rounded-full bg-foreground/15" />
          <span className="size-2.5 rounded-full bg-foreground/15" />
        </div>
      </div>
      <div className="relative aspect-[16/9] overflow-hidden">
        <Image src={image.src} alt={image.alt} fill sizes="(min-width: 768px) 50vw, 100vw" placeholder="blur" className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]" />
      </div>
      <div className="flex items-center justify-between gap-4 p-5">
        <div>
          <p className="font-semibold">{title}</p>
          <p className="text-sm text-muted-foreground">{text}</p>
        </div>
        <ArrowUpRight className="size-5 shrink-0 text-muted-foreground transition-colors group-hover:text-primary" aria-hidden />
      </div>
    </a>
  );
}
