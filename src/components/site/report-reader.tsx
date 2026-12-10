"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Download, Expand, NavArrowLeft, NavArrowRight, Xmark } from "iconoir-react";

/* ══ Report reader ═══════════════════════════════════════════
   Opens a report PDF as a book you leaf through, full screen. Free and open
   source: PDF.js (pdfjs-dist, Apache-2.0) draws the pages, StPageFlip
   (page-flip, MIT) turns them. Both load the first time a report is opened,
   not with the page.

   ── HOW IT WORKS ────────────────────────────────────────
   Every page gets an empty canvas so the book can open straight away; the
   pages are then drawn in order, the first few first. Two pages side by side
   on wide screens, one at a time on narrow ones. Turn by dragging a corner,
   clicking a page, the arrows, or the keyboard. Esc or the close button
   shuts it; the page behind does not scroll while it is open. With sound on,
   each turn makes a soft paper sound (made in the browser, no audio file).

   The PDF.js worker lives in public/pdfjs and must match pdfjs-dist. */

type Book = import("page-flip/dist/js/page-flip.module.js").PageFlip;

/** A short, soft paper swish from filtered noise. */
function swish() {
  try {
    const Ctx = window.AudioContext ?? (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    const ctx = (swish as unknown as { ctx?: AudioContext }).ctx ?? new Ctx();
    (swish as unknown as { ctx?: AudioContext }).ctx = ctx;
    const len = Math.floor(ctx.sampleRate * 0.35);
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 2) * Math.min(1, i / (len * 0.15));
    const src = ctx.createBufferSource();
    src.buffer = buf;
    const band = ctx.createBiquadFilter();
    band.type = "bandpass";
    band.frequency.value = 2400;
    band.Q.value = 0.6;
    const gain = ctx.createGain();
    gain.gain.value = 0.18;
    src.connect(band).connect(gain).connect(ctx.destination);
    src.start();
  } catch {}
}

export function ReportReader({ pdf, title, sound, onClose }: { pdf: string; title: string; sound: boolean; onClose: () => void }) {
  const root = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const book = useRef<Book | null>(null);
  const soundOn = useRef(sound);
  soundOn.current = sound;
  const [pages, setPages] = useState(0);
  const [at, setAt] = useState(0);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);
  const [spread, setSpread] = useState(false);

  useEffect(() => {
    const el = stage.current;
    if (!el) return;
    let cancelled = false;
    let doc: { loadingTask?: { destroy: () => Promise<void> } } | null = null;
    const holder = document.createElement("div");
    el.appendChild(holder);

    (async () => {
      const pdfjs = await import("pdfjs-dist");
      pdfjs.GlobalWorkerOptions.workerSrc = "/pdfjs/pdf.worker.min.mjs";
      const loaded = await pdfjs.getDocument({ url: pdf }).promise;
      doc = loaded;
      if (cancelled) return;
      const n = loaded.numPages;
      const first = await loaded.getPage(1);
      const v1 = first.getViewport({ scale: 1 });
      const aspect = v1.width / v1.height;

      // the largest page that fits: two side by side from 640px, one below
      const H = el.clientHeight - 24;
      const W = el.clientWidth - 24;
      const single = W < 640;
      const ph = Math.max(240, Math.min(H, (single ? W : W / 2) / aspect, 1400));
      const pw = Math.round(ph * aspect);
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      const scale = (ph * dpr) / v1.height;

      const sheets: HTMLElement[] = [];
      const canvases: HTMLCanvasElement[] = [];
      for (let i = 0; i < n; i++) {
        const page = document.createElement("div");
        page.className = "rr-page";
        const c = document.createElement("canvas");
        c.width = Math.round(v1.width * scale);
        c.height = Math.round(v1.height * scale);
        page.appendChild(c);
        sheets.push(page);
        canvases.push(c);
      }

      holder.style.width = "100%";
      holder.style.maxWidth = `${single ? pw : pw * 2}px`;
      const { PageFlip } = await import("page-flip/dist/js/page-flip.module.js");
      if (cancelled) return;
      const pf = new PageFlip(holder, {
        width: pw,
        height: Math.round(ph),
        size: "stretch",
        // StPageFlip shows one page when its box is narrower than two of these
        minWidth: Math.min(300, pw),
        maxWidth: pw,
        minHeight: Math.round(Math.min(300, pw) / aspect),
        maxHeight: Math.round(ph),
        showCover: true,
        usePortrait: true,
        mobileScrollSupport: false,
        maxShadowOpacity: 0.45,
        flippingTime: 750,
      });
      pf.loadFromHTML(sheets);
      pf.on("flip", (e) => setAt(Number(e.data)));
      pf.on("changeOrientation", (e) => setSpread(e.data === "landscape"));
      setSpread(pf.getOrientation() === "landscape");
      pf.on("changeState", (e) => {
        if (e.data === "flipping" && soundOn.current) swish();
      });
      book.current = pf;
      setPages(n);
      setReady(true);

      // draw the pages, in order
      for (let i = 0; i < n && !cancelled; i++) {
        const p = i === 0 ? first : await loaded.getPage(i + 1);
        if (cancelled) return;
        const viewport = p.getViewport({ scale });
        const c = canvases[i];
        await p.render({ canvas: c, canvasContext: c.getContext("2d")!, viewport }).promise;
      }
    })().catch(() => !cancelled && setFailed(true));

    return () => {
      cancelled = true;
      try {
        book.current?.destroy();
      } catch {}
      book.current = null;
      doc?.loadingTask?.destroy();
      el.innerHTML = "";
    };
  }, [pdf]);

  const next = useCallback(() => book.current?.flipNext(), []);
  const prev = useCallback(() => book.current?.flipPrev(), []);
  const fullscreen = () => {
    if (document.fullscreenElement) document.exitFullscreen();
    else root.current?.requestFullscreen?.();
  };

  // keys: Esc closes, arrows turn; the page behind stays put
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && !document.fullscreenElement) onClose();
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
    };
    window.addEventListener("keydown", onKey);
    const overflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = overflow;
    };
  }, [onClose, next, prev]);

  const btn = "grid size-11 place-items-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20 disabled:opacity-30";

  return createPortal(
    <div ref={root} role="dialog" aria-modal="true" aria-label={title} className="fixed inset-0 z-[300] flex flex-col bg-[#0b1f36] text-white">
      <style>{CSS}</style>
      <div className="flex items-center justify-between gap-4 px-5 py-4 sm:px-8">
        <p className="truncate text-base font-semibold sm:text-lg">{title}</p>
        <div className="flex shrink-0 items-center gap-2">
          <a href={pdf} download className="inline-flex h-10 items-center gap-2 rounded-full bg-white/10 px-4 text-sm font-medium transition-colors hover:bg-white/20">
            <Download className="size-4" aria-hidden />
            <span className="hidden sm:inline">Download PDF</span>
          </a>
          <button type="button" onClick={onClose} autoFocus aria-label="Close the report" className="grid size-10 place-items-center rounded-full bg-white text-primary transition-colors hover:bg-white/85">
            <Xmark className="size-5" aria-hidden />
          </button>
        </div>
      </div>

      <div className="relative min-h-0 flex-1">
        <div ref={stage} className="rr-stage absolute inset-0 flex items-center justify-center" />
        {!ready && !failed && <p className="absolute inset-0 grid place-items-center text-white/70">Opening the report…</p>}
        {failed && (
          <p className="absolute inset-0 grid place-items-center px-6 text-center text-white/80">
            <span>
              The reader could not open this report.{" "}
              <a href={pdf} className="underline">
                Open the PDF instead
              </a>
            </span>
          </p>
        )}
      </div>

      <div className="flex items-center justify-center gap-3 px-5 py-4">
        <button type="button" onClick={prev} disabled={!ready || at === 0} aria-label="Previous page" className={btn}>
          <NavArrowLeft className="size-5" aria-hidden />
        </button>
        <p className="min-w-[5.5rem] text-center text-sm font-medium tabular-nums text-white/80" aria-live="polite">
          {/* "2–3 / 36" when two pages are open side by side */}
          {ready ? `${spread && at > 0 && at < pages - 1 ? `${at + 1}–${at + 2}` : at + 1} / ${pages}` : " "}
        </p>
        <button type="button" onClick={next} disabled={!ready || at >= pages - 1} aria-label="Next page" className={btn}>
          <NavArrowRight className="size-5" aria-hidden />
        </button>
        <button type="button" onClick={fullscreen} aria-label="Full screen" className={`${btn} ml-2 hidden sm:grid`}>
          <Expand className="size-5" aria-hidden />
        </button>
      </div>
    </div>,
    document.body,
  );
}

const CSS = `
.rr-page { background: #fff; overflow: hidden; }
.rr-page canvas { display: block; width: 100%; height: 100%; }
`;
