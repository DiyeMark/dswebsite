"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { usePathname } from "next/navigation";

/**
 * Sticky header with no background of its own: the logo, the glass menu bar and the buttons
 * float over the page. data-float="true" once scrolled over light content (the bar and the
 * Give button get a firmer frosted fill). While a menu is open the page behind dims and the
 * header takes its light style over it.
 * Over the hero photo, and over any dark section as you scroll (navy, green, terracotta,
 * black, the footer), it uses its light style: white logo, glass bar with white text, gold
 * button (data-overlay="true"); children style themselves with group-data-[overlay=true]/header.
 * A section can state its tone with data-tone="dark" or "light" (photo panels, for example);
 * otherwise the first solid background behind the header decides.
 * The logo follows what is directly behind it (data-logo-light), so a split section (white on
 * the left, navy on the right) gets a navy logo and a light menu. Over dark sections, as
 * opposed to the hero photo, the glass bar is tinted navy (data-deep) so its white text also
 * reads where part of it crosses something light.
 * Below the hero the logo hides while scrolling down and returns on the way up
 * (data-logo-hidden); the menu and buttons always stay. Inside a full-screen
 * section marked data-hide-header the whole bar slides away until the reader
 * scrolls up (data-hidden); keyboard focus always brings it back.
 */

/** Perceived lightness, 0..1, of any CSS colour; null if it is mostly transparent.
    Painted onto a 1px canvas so every colour format (hex, rgb, oklab, color-mix) reads the same. */
const toneCache = new Map<string, number | null>();
let probe: CanvasRenderingContext2D | null = null;
function lightness(css: string): number | null {
  if (toneCache.has(css)) return toneCache.get(css)!;
  probe ??= document.createElement("canvas").getContext("2d", { willReadFrequently: true });
  let l: number | null = null;
  if (probe) {
    probe.clearRect(0, 0, 1, 1);
    probe.fillStyle = css;
    probe.fillRect(0, 0, 1, 1);
    const [r, g, b, a] = probe.getImageData(0, 0, 1, 1).data;
    l = a < 128 ? null : (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  }
  toneCache.set(css, l);
  return l;
}

/** Is the page dark at this point, under the header? */
function darkAt(x: number, y: number): boolean {
  for (const hit of document.elementsFromPoint(x, y)) {
    if (hit.closest("header")) continue;
    for (let el: Element | null = hit; el && el !== document.documentElement; el = el.parentElement) {
      const tone = (el as HTMLElement).dataset?.tone;
      if (tone) return tone === "dark";
      const l = lightness(getComputedStyle(el).backgroundColor);
      if (l !== null) return l < 0.5;
    }
    return false;
  }
  return false;
}
/** Lets the mega menu tell the header it is open (the header takes its light style). */
const MenuOpenContext = createContext<(open: boolean) => void>(() => {});
export const useSetMenuOpen = () => useContext(MenuOpenContext);

export function HeaderShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  // pages whose top is a dark full-screen stage (light header text over it)
  const isHome = ["/", "/partnerships", "/about", "/gara-hub", "/our-work", "/our-work/bootcamp", "/our-work/hackathons", "/impact", "/for-churches"].includes(pathname);
  const [atTop, setAtTop] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const [overHero, setOverHero] = useState(false);
  const [overDark, setOverDark] = useState(false);
  const [logoOnDark, setLogoOnDark] = useState(false);
  const [logoHidden, setLogoHidden] = useState(false);
  const [barHidden, setBarHidden] = useState(false);

  useEffect(() => {
    let frame = 0;
    let lastY = window.scrollY;
    let goingUp = false;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const y = window.scrollY;
        setAtTop(y < 8);
        // Homepage: still over the hero photo until the solid part of the next section reaches the header
        const after = document.getElementById("after-hero");
        if (after) {
          // with the optional fade on, wait until its mostly-solid part reaches the header
          const fadePx = (parseFloat(getComputedStyle(after).getPropertyValue("--hero-fade")) || 0) * 16;
          setOverHero(after.getBoundingClientRect().top + fadePx * 0.7 > 80);
        } else setOverHero(false);
        // what lies behind the logo, the menu and the buttons: dark if most of it is
        const w = window.innerWidth;
        const left = darkAt(w * 0.12, 40);
        const hits = [left, darkAt(w * 0.5, 40), darkAt(w * 0.88, 40)].filter(Boolean).length;
        setOverDark(y > 8 && hits >= 2);
        setLogoOnDark(y > 8 && left);
        // the hero: the homepage photo, or the first screen of any other page
        const heroEnd = after ? after.getBoundingClientRect().top + y - 80 : window.innerHeight * 0.6;
        // a few pixels of slack so a trackpad's jitter doesn't make it flicker
        if (y < heroEnd) setLogoHidden(false);
        else if (y > lastY + 4) setLogoHidden(true);
        else if (y < lastY - 4) setLogoHidden(false);
        if (y > lastY + 4) goingUp = false;
        else if (y < lastY - 4) goingUp = true;
        // a full-screen section filling the top of the window: no bar unless scrolling up
        const immersive = [...document.querySelectorAll("[data-hide-header]")].some((el) => {
          const r = el.getBoundingClientRect();
          return r.top <= 1 && r.bottom > 80;
        });
        setBarHidden(immersive && y > 8 && !goingUp);
        if (Math.abs(y - lastY) > 4 || y < heroEnd) lastY = y;
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [pathname]);

  const onHero = isHome && (atTop || overHero);
  return (
    <header
      data-overlay={onHero || overDark || menuOpen}
      data-deep={overDark && !onHero && !menuOpen}
      data-logo-light={onHero || logoOnDark || menuOpen}
      data-logo-hidden={logoHidden && !menuOpen}
      data-float={!menuOpen && !atTop && !(isHome && overHero) && !overDark}
      data-hidden={barHidden && !menuOpen}
      className={
        "group/header fixed inset-x-0 top-0 z-40 text-foreground transition-transform duration-300 ease-out focus-within:translate-y-0 data-[hidden=true]:-translate-y-[calc(100%+1.5rem)] data-[overlay=true]:text-white motion-reduce:transition-none"
      }
    >
      <MenuOpenContext.Provider value={setMenuOpen}>{children}</MenuOpenContext.Provider>
    </header>
  );
}
