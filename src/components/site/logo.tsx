import Link from "next/link";

/** Placeholder wordmark — replace with the official DS logo (SVG) when available. */
export function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2.5" aria-label="DS Ethiopia, home">
      <span
        aria-hidden
        className="relative grid size-9 place-items-center rounded-lg bg-primary text-sm font-bold text-primary-foreground"
      >
        DS
        <span className="absolute -right-0.5 -top-0.5 size-2.5 rounded-full bg-accent ring-2 ring-background" />
      </span>
      <span className="leading-tight">
        <span className="block text-[0.95rem] font-semibold">DS Ethiopia</span>
        <span className="hidden text-xs text-muted-foreground sm:block">Digital Strategies · GCME</span>
      </span>
    </Link>
  );
}
