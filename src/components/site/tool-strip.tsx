"use client";

import { useEffect, useRef, useState, type ComponentType, type SVGProps } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChatBubble, Coins } from "iconoir-react";
import { productGroups, productPath, type Product } from "@/content/products";
import turumbaLogo from "@/assets/images/products/logos/full/turumba.png";
import { photos, screens, type Media } from "@/content/media";
import { cn } from "@/lib/utils";

type Visual =
  | { kind: "photo"; media: Media }
  | { kind: "tile"; tone: "navy" | "gold" | "light"; icon: ComponentType<SVGProps<SVGSVGElement>> }
  | { kind: "logo"; tone: "navy" | "gold" | "light"; media: Media };

/**
 * What each tool's card shows. Tools without a screenshot yet get a clean
 * brand-coloured tile with an icon; swap in a screenshot when one exists.
 */
const visuals: Record<string, Visual> = {
  Yotor: { kind: "photo", media: screens.yotorApp },
  MyFellow: { kind: "photo", media: screens.myfellow },
  Turumba: { kind: "logo", tone: "light", media: { src: turumbaLogo, alt: "" } },
  // stand-in: one of our events, until there is a screenshot of the tool
  "Event management": { kind: "photo", media: photos.campusSummit2026 },
  EasyGive: { kind: "tile", tone: "gold", icon: Coins },
  "AI Persona": { kind: "tile", tone: "navy", icon: ChatBubble },
};

const equip = productGroups.find((g) => g.id === "equip")?.items ?? [];
const turumba = productGroups.flatMap((g) => g.items).find((p) => p.name === "Turumba");
/** The church tools, with Turumba (the messaging platform churches use to follow up) after MyFellow. */
const tools = turumba ? [...equip.slice(0, 2), turumba, ...equip.slice(2)] : equip;

const tileTones = {
  navy: "bg-primary text-primary-foreground",
  gold: "bg-accent text-foreground",
  light: "bg-muted text-primary",
};

/** Speed of the gentle drift, in pixels per second. */
const DRIFT = 24;

/**
 * A full-width strip of tools: names above, big cards below. It loops without
 * end, drifts slowly on its own, and can be moved by trackpad swipe, shift +
 * wheel or dragging with the mouse. Hovering a card shows what the tool is.
 */
export function ToolStrip() {
  const scroller = useRef<HTMLDivElement>(null);
  const set = useRef<HTMLUListElement>(null);
  const [dragging, setDragging] = useState(false);

  useEffect(() => {
    const el = scroller.current;
    const first = set.current;
    if (!el || !first) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // three copies side by side; we live in the middle one and wrap around
    let width = first.offsetWidth;
    const centre = () => {
      width = first.offsetWidth;
      el.scrollLeft = width;
    };
    centre();
    const ro = new ResizeObserver(centre);
    ro.observe(first);

    const wrap = () => {
      if (el.scrollLeft < width * 0.5) el.scrollLeft += width;
      else if (el.scrollLeft > width * 1.5) el.scrollLeft -= width;
    };
    el.addEventListener("scroll", wrap, { passive: true });

    // drag with the mouse, with a little momentum on release
    let down = false;
    let moved = 0;
    let lastX = 0;
    let lastT = 0;
    let velocity = 0;
    let glide = 0;
    let paused = false;
    let idleUntil = 0;

    const onDown = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || e.button !== 0) return;
      down = true;
      moved = 0;
      lastX = e.clientX;
      lastT = performance.now();
      velocity = 0;
      cancelAnimationFrame(glide);
    };
    const onMove = (e: PointerEvent) => {
      if (!down) return;
      const dx = e.clientX - lastX;
      const now = performance.now();
      moved += Math.abs(dx);
      if (moved > 6) setDragging(true);
      el.scrollLeft -= dx;
      velocity = dx / Math.max(1, now - lastT);
      lastX = e.clientX;
      lastT = now;
    };
    const onUp = () => {
      if (!down) return;
      down = false;
      setTimeout(() => setDragging(false), 0);
      idleUntil = performance.now() + 2500;
      let v = velocity * 16;
      const step = () => {
        if (Math.abs(v) < 0.3) return;
        el.scrollLeft -= v;
        v *= 0.94;
        glide = requestAnimationFrame(step);
      };
      if (!reduce) glide = requestAnimationFrame(step);
    };
    // a drag should not also open the card under the pointer
    const onClick = (e: MouseEvent) => {
      if (moved > 6) {
        e.preventDefault();
        e.stopPropagation();
      }
    };
    el.addEventListener("pointerdown", onDown);
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    el.addEventListener("click", onClick, true);

    // any manual scrolling (trackpad, wheel, keys) rests the drift for a moment
    const rest = () => (idleUntil = performance.now() + 2500);
    el.addEventListener("wheel", rest, { passive: true });
    el.addEventListener("touchstart", rest, { passive: true });
    const pause = () => (paused = true);
    const resume = () => (paused = false);
    el.addEventListener("pointerenter", pause);
    el.addEventListener("pointerleave", resume);
    el.addEventListener("focusin", pause);
    el.addEventListener("focusout", resume);

    // the slow drift, only while the strip is on screen
    let visible = false;
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    io.observe(el);
    let raf = 0;
    let prev = performance.now();
    let carry = 0;
    const tick = (now: number) => {
      const dt = Math.min(64, now - prev);
      prev = now;
      if (visible && !paused && !down && now > idleUntil) {
        carry += (DRIFT * dt) / 1000;
        const whole = Math.trunc(carry);
        if (whole) {
          el.scrollLeft += whole;
          carry -= whole;
        }
      }
      raf = requestAnimationFrame(tick);
    };
    if (!reduce) raf = requestAnimationFrame(tick);

    return () => {
      ro.disconnect();
      io.disconnect();
      cancelAnimationFrame(raf);
      cancelAnimationFrame(glide);
      el.removeEventListener("scroll", wrap);
      el.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      el.removeEventListener("click", onClick, true);
      el.removeEventListener("wheel", rest);
      el.removeEventListener("touchstart", rest);
      el.removeEventListener("pointerenter", pause);
      el.removeEventListener("pointerleave", resume);
      el.removeEventListener("focusin", pause);
      el.removeEventListener("focusout", resume);
    };
  }, []);

  return (
    <div
      ref={scroller}
      className={cn(
        "flex overflow-x-auto overscroll-x-contain pt-3 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
        dragging ? "cursor-grabbing select-none" : "cursor-grab",
      )}
    >
      {[0, 1, 2].map((copy) => (
        <ul
          key={copy}
          ref={copy === 0 ? set : undefined}
          aria-hidden={copy !== 1 || undefined}
          className="flex shrink-0 gap-2 pr-2"
        >
          {tools.map((t) => (
            <ToolCard key={t.name} tool={t} hidden={copy !== 1} />
          ))}
        </ul>
      ))}
    </div>
  );
}

function ToolCard({ tool: t, hidden }: { tool: Product; hidden: boolean }) {
  const v = visuals[t.name];
  const external = Boolean(t.href);
  const href = t.href ?? productPath(t);
  const body = (
    <>
      <span className="block pb-2.5 text-xs font-semibold tracking-[0.12em] text-foreground uppercase sm:text-sm">{t.name}</span>
      <span className="relative block aspect-[4/5] w-[72vw] overflow-hidden bg-muted transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-1.5 sm:w-[44vw] lg:w-[28vw] xl:w-[24vw] 2xl:w-[22rem]">
        {v?.kind === "photo" ? (
          <Image
            src={v.media.src}
            alt=""
            fill
            draggable={false}
            sizes="(min-width: 1536px) 352px, (min-width: 1024px) 28vw, 72vw"
            placeholder="blur"
            className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
          />
        ) : v?.kind === "logo" ? (
          <span className={cn("absolute inset-0 grid place-items-center", tileTones[v.tone])}>
            <Image src={v.media.src} alt="" draggable={false} sizes="160px" className="w-2/5 max-w-40" />
          </span>
        ) : v?.kind === "tile" ? (
          <span className={cn("absolute inset-0 grid place-items-center", tileTones[v.tone])}>
            <v.icon className="size-24 sm:size-28" strokeWidth={1.1} aria-hidden />
          </span>
        ) : null}
        {/* what the tool is, shown on hover */}
        <span className="absolute bottom-3 left-3 max-w-[calc(100%-1.5rem)] translate-y-2 rounded-full bg-black/70 px-3 py-1.5 text-xs font-medium text-white opacity-0 backdrop-blur transition-[opacity,translate] duration-300 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100 sm:text-sm">
          {t.tagline}
        </span>
      </span>
    </>
  );
  const cls = "group block outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-4";
  return (
    <li className="shrink-0">
      {external ? (
        <a
          href={href}
          target="_blank"
          rel="noreferrer"
          draggable={false}
          tabIndex={hidden ? -1 : undefined}
          aria-label={`${t.name}: ${t.tagline} (opens in a new tab)`}
          className={cls}
        >
          {body}
        </a>
      ) : (
        <Link href={href} draggable={false} tabIndex={hidden ? -1 : undefined} aria-label={`${t.name}: ${t.tagline}`} className={cls}>
          {body}
        </Link>
      )}
    </li>
  );
}
