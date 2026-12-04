"use client";

import { useState } from "react";
import { ArrowUpRight, SoundHigh, SoundOff } from "iconoir-react";
import { Bookshelf, type BookshelfBook } from "@/components/motion/bookshelf";
import { reports } from "@/content/movements";
import { cn } from "@/lib/utils";

const titleFor = (r: (typeof reports)[number]) =>
  r.year === "2026" ? `Report 2026 · ${r.headline}` : `Annual Report ${r.year}`;

const books: BookshelfBook[] = reports.map((r) => ({
  id: r.year,
  title: titleFor(r),
  author: "GCME Digital Strategies",
  color: r.book.color,
  thickness: r.book.thickness,
}));

/** Soft light on a library wall: a spotlight behind the books and faint vertical panels. */
const WALL = [
  "radial-gradient(55% 65% at 50% 42%, rgb(255 255 255) 0%, rgb(255 255 255 / 0.85) 35%, rgb(255 255 255 / 0) 75%)",
  "repeating-linear-gradient(90deg, transparent 0 95px, rgb(14 26 43 / 0.035) 95px 96px)",
  "linear-gradient(180deg, #f4f4f4 0%, #eceef1 100%)",
].join(", ");

/**
 * Every report as a book. Click a spine to pull it out; click the open cover
 * (or the link below) to read that year's PDF in a new tab. Sound can be switched off.
 */
export function ReportShelf() {
  const [open, setOpen] = useState<string | null>(reports[1]?.year ?? null);
  const [sound, setSound] = useState(true);
  const report = reports.find((r) => r.year === open);

  const openPdf = (year: string) => {
    const pdf = reports.find((r) => r.year === year)?.pdf;
    if (pdf) window.open(pdf, "_blank", "noopener,noreferrer");
  };

  return (
    <div
      className="relative overflow-hidden rounded-2xl px-4 pt-16 pb-10 shadow-[inset_0_-40px_80px_-60px_rgb(14_26_43/0.25)] sm:px-10"
      style={{ backgroundImage: WALL }}
    >
      {/* Sound on/off */}
      <button
        type="button"
        role="switch"
        aria-checked={sound}
        onClick={() => setSound((s) => !s)}
        className="absolute top-5 right-5 inline-flex h-10 items-center gap-2.5 rounded-full bg-white/80 pr-3 pl-2 text-sm font-medium shadow-[0_2px_12px_rgb(14_26_43/0.08)] backdrop-blur transition-colors hover:bg-white"
      >
        <span
          aria-hidden
          className={cn(
            "relative h-6 w-10 rounded-full transition-colors duration-200",
            sound ? "bg-primary" : "bg-foreground/20",
          )}
        >
          <span
            className={cn(
              "absolute top-0.5 left-0.5 size-5 rounded-full bg-white shadow transition-transform duration-200",
              sound && "translate-x-4",
            )}
          />
        </span>
        {sound ? <SoundHigh className="size-4" aria-hidden /> : <SoundOff className="size-4 text-muted-foreground" aria-hidden />}
        Sound
      </button>

      {/* The shelf; the plank sits where the books stand (32px of the shelf's 384px box) */}
      <div className="relative mx-auto max-w-3xl overflow-x-clip">
        <div
          aria-hidden
          className="absolute top-[91.67%] left-1/2 h-4 w-[min(640px,96%)] -translate-x-1/2 rounded-[3px] bg-gradient-to-b from-white to-[#dfe2e7] shadow-[0_1px_0_rgb(255_255_255)_inset,0_14px_24px_-10px_rgb(14_26_43/0.35)]"
        />
        <Bookshelf
          books={books}
          value={open}
          onValueChange={setOpen}
          onOpenBookClick={openPdf}
          sound={sound}
          height={320}
          className="relative w-full"
          labels={{ label: "Digital Strategies reports" }}
        />
      </div>

      <div className="mt-10 flex min-h-[4.5rem] flex-col items-center text-center" aria-live="polite">
        {report ? (
          <>
            <p className="text-lg font-semibold">{titleFor(report)}</p>
            <p className="mt-0.5 text-sm text-muted-foreground">{report.stats.join(" · ")}</p>
            {report.pdf ? (
              <a
                href={report.pdf}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline"
              >
                Click the cover or read the PDF <ArrowUpRight className="size-4" aria-hidden />
              </a>
            ) : (
              <p className="mt-3 text-sm text-muted-foreground">PDF coming soon</p>
            )}
          </>
        ) : (
          <p className="text-sm text-muted-foreground">Click a book to pull it off the shelf.</p>
        )}
      </div>
    </div>
  );
}
