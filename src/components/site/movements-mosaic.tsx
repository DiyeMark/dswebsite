import Image from "next/image";
import Link from "next/link";
import { movements } from "@/content/movements";
import { cn } from "@/lib/utils";

/** Photo bento: one large tile and four small ones. */
export function MovementsMosaic() {
  return (
    <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:auto-rows-[15rem] lg:grid-cols-4">
      {movements.map((m, i) => (
        <li key={m.title} className={cn(i === 0 && "sm:col-span-2 lg:row-span-2")}>
          <Link
            href={m.href ?? "#"}
            className={cn(
              "group relative block h-full min-h-60 overflow-hidden rounded-xl bg-muted",
              i === 0 && "min-h-80",
            )}
          >
            <Image
              src={m.photo.src}
              alt={m.photo.alt}
              fill
              sizes={i === 0 ? "(min-width: 1024px) 50vw, 100vw" : "(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"}
              placeholder="blur"
              className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-5 text-white">
              <p className={cn("font-semibold", i === 0 ? "text-2xl sm:text-3xl" : "text-lg")}>{m.title}</p>
              <p className="mt-0.5 text-sm font-medium text-accent">{m.stat}</p>
              <p className="mt-0.5 text-xs text-white/75">{m.caption}</p>
            </div>
          </Link>
        </li>
      ))}
    </ul>
  );
}
