import Image from "next/image";
import type { Media } from "@/content/media";

/** Simple photo grid with optional captions. */
export function PhotoGrid({ items }: { items: (Media & { caption?: string })[] }) {
  return (
    <ul className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3">
      {items.map((m) => (
        <li key={m.alt}>
          <figure>
            <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-muted">
              <Image src={m.src} alt={m.alt} fill sizes="(min-width: 1024px) 33vw, 50vw" placeholder="blur" className="object-cover" />
            </div>
            {m.caption && <figcaption className="mt-2 text-sm text-muted-foreground">{m.caption}</figcaption>}
          </figure>
        </li>
      ))}
    </ul>
  );
}
