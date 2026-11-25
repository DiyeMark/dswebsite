import Image from "next/image";
import { campaigns } from "@/content/campaigns";

/** Horizontal poster gallery. Scroll-snap only — no JavaScript. */
export function CampaignGallery() {
  return (
    <div className="-mx-5 sm:-mx-8">
      <ul
        tabIndex={0}
        aria-label="Campaign posters — scroll sideways"
        className="flex snap-x snap-mandatory scroll-px-5 gap-4 overflow-x-auto px-5 pb-4 sm:scroll-px-8 [scrollbar-width:thin] sm:gap-5 sm:px-8">
        {campaigns.map((c) => (
          <li key={c.hashtag} className="w-[68%] shrink-0 snap-start sm:w-[42%] md:w-[30%] lg:w-[23%]">
            <figure className="group">
              <div className="relative aspect-[4/5] overflow-hidden rounded-xl bg-muted">
                <Image
                  src={c.poster.src}
                  alt={c.poster.alt}
                  fill
                  sizes="(min-width: 1024px) 23vw, (min-width: 640px) 42vw, 68vw"
                  placeholder="blur"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-4 pt-16 text-white">
                  <p className="text-3xl font-semibold tracking-tight">{c.stat}</p>
                  <p className="text-sm text-white/80">{c.statLabel}</p>
                </div>
              </div>
              <figcaption className="mt-3">
                <p className="font-semibold">
                  {c.name} <span className="font-normal text-muted-foreground">· {c.when}</span>
                </p>
                <p className="text-sm text-muted-foreground">
                  <span lang="am">{c.hashtag}</span> — {c.meaning}
                </p>
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </div>
  );
}
