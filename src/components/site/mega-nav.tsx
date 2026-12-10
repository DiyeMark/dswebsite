"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ArrowRight,
  Book,
  BookStack,
  Calendar,
  ChatBubbleQuestion,
  Church,
  Code,
  Community,
  Donate,
  Globe,
  GraduationCap,
  Group,
  Heart,
  Language,
  LightBulb,
  Megaphone,
  MessageText,
  OpenBook,
  Plus,
  Podcast,
  Reports,
  Send,
  Sparks,
  StatsReport,
  SunLight,
  UserLove,
} from "iconoir-react";
import { mainNav, resourcesMenu, workMenu, type MainNavItem } from "@/content/site";
import Image, { type StaticImageData } from "next/image";
import { productGroups, productPath, type Product } from "@/content/products";
import { productLogos } from "@/content/product-logos";
import { useSetMenuOpen } from "./header-shell";
import { cn } from "@/lib/utils";

type MenuId = NonNullable<MainNavItem["menu"]>;
type Icon = typeof Book;

const productIcons: Record<string, Icon> = {
  HabeshaStudent: ChatBubbleQuestion,
  EveryBarataa: Language,
  EveryStudent: Globe,
  Tesfa: SunLight,
  Gemenaye: OpenBook,
  "The Mentor Ministry (TMM)": UserLove,
  "Melhik Podcast": Podcast,
  "Addis Hiwot": BookStack,
  Hulentenawi: GraduationCap,
  Yotor: Church,
  MyFellow: Community,
  "Event management": Calendar,
  EasyGive: Donate,
  Turumba: Send,
};
const resourceIcons: Record<string, Icon> = {
  "Talk to a mentor": UserLove,
  "Explore faith": ChatBubbleQuestion,
  "Grow in faith": Book,
  "Annual reports": Reports,
  Partnerships: Church,
  "Case studies": StatsReport,
  "How we count": MessageText,
  "Training for churches": Group,
  "Gara Innovation Hub": LightBulb,
  Give: Heart,
};

/**
 * Desktop navigation, centred in a frosted glass bar. Our Work, Products and Resources each have a small
 * square plus button that turns into a cross while its menu is open.
 *
 * The menu is a floating 6px card just under the bar, inside the page margins, laid out like
 * the site's joined bands: a grey intro cell (eyebrow, one line, a link), then columns split by
 * thin lines. Products follows the journey with numbered colour markers (gold, terracotta,
 * green, navy, as in Platforms); rows are compact: logo or icon, name, one line, an arrow on hover.
 * Opening: the page dims, the card drops down, the column lines draw in, then each row rises
 * from behind its own mask (styles in globals.css, .mega-*). The header keeps its light style
 * over the dimmed page. Opens on hover or click; closes on Escape, outside click or navigation.
 */
export function MegaNav() {
  const pathname = usePathname();
  const [open, setOpen] = useState<MenuId | null>(null);
  const navRef = useRef<HTMLElement>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const setMenuOpen = useSetMenuOpen();

  useEffect(() => setMenuOpen(open !== null), [open, setMenuOpen]);
  useEffect(() => setOpen(null), [pathname]);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(null);
    const onClick = (e: MouseEvent) => {
      if (!navRef.current?.contains(e.target as Node)) setOpen(null);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClick);
    };
  }, [open]);

  // when a menu opened on hover, so a click that lands right after it does not shut it again
  const openedAt = useRef(0);
  const show = (id: MenuId) => {
    clearTimeout(closeTimer.current);
    setOpen((cur) => {
      if (cur !== id) openedAt.current = performance.now();
      return id;
    });
  };
  const hideSoon = () => {
    clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setOpen(null), 150);
  };

  const linkBase =
    "transition-colors text-foreground/75 hover:text-foreground group-data-[overlay=true]/header:text-white/85 group-data-[overlay=true]/header:hover:text-white";

  // Keep the last menu's content on screen while the panel closes.
  const [shown, setShown] = useState<MenuId>("products");
  useEffect(() => {
    if (open) setShown(open);
  }, [open]);

  return (
    <nav ref={navRef} aria-label="Main" className="hidden xl:block" onMouseLeave={hideSoon}>
      {/* Glass bar with 6px corners, the same frosted glass as the Give button. Scrolled over the
          page it turns a firmer light frost so it reads over any section; over dark sections it is
          tinted navy (see header-shell.tsx). */}
      <ul className="flex h-14 items-center gap-1 rounded-md bg-foreground/5 px-3 text-[0.95rem] backdrop-blur-md transition-colors duration-300 group-data-[overlay=true]/header:bg-white/15 group-data-[deep=true]/header:bg-primary/80! group-data-[float=true]/header:bg-[#f4f4f4]/85 group-data-[float=true]/header:backdrop-blur-xl">
        {mainNav.map((item) => {
          const active = pathname === item.href || pathname.startsWith(item.href + "/");
          if (!item.menu) {
            return (
              <li key={item.label} onMouseEnter={hideSoon}>
                <Link
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    linkBase,
                    "block px-3.5 py-2",
                    "aria-[current=page]:font-semibold aria-[current=page]:text-foreground group-data-[overlay=true]/header:aria-[current=page]:text-white",
                  )}
                >
                  {item.label}
                </Link>
              </li>
            );
          }
          const isOpen = open === item.menu;
          return (
            <li key={item.label} onMouseEnter={() => show(item.menu!)} className="flex items-center gap-1 pr-1.5">
              <Link
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  linkBase,
                  "block py-2 pr-1 pl-3.5",
                  "aria-[current=page]:font-semibold aria-[current=page]:text-foreground group-data-[overlay=true]/header:aria-[current=page]:text-white",
                  isOpen && "text-foreground group-data-[overlay=true]/header:text-white",
                )}
              >
                {item.label}
              </Link>
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls="mega-panel"
                aria-label={`${isOpen ? "Hide" : "Show"} the ${item.label} menu`}
                onClick={() => {
                  if (isOpen && performance.now() - openedAt.current < 500) return;
                  if (!isOpen) openedAt.current = performance.now();
                  setOpen(isOpen ? null : item.menu!);
                }}
                className={cn(
                  "grid size-7 cursor-pointer place-items-center rounded-sm bg-foreground/[0.07] text-primary transition-colors hover:bg-foreground/[0.12]",
                  "group-data-[overlay=true]/header:bg-[#0a0a0a]/35 group-data-[overlay=true]/header:text-accent group-data-[overlay=true]/header:hover:bg-[#0a0a0a]/50",
                )}
              >
                <Plus className={cn("size-4 transition-transform duration-300", isOpen && "rotate-45")} strokeWidth={2} aria-hidden />
              </button>
            </li>
          );
        })}
      </ul>

      {/* Dims the whole page behind the header; pointing or clicking here closes the menu */}
      <div
        aria-hidden
        onMouseEnter={hideSoon}
        onClick={() => setOpen(null)}
        className={cn(
          "fixed inset-0 -z-10 bg-[#0a0a0a]/55 transition-opacity duration-500",
          open ? "opacity-100" : "pointer-events-none opacity-0",
        )}
      />

      {/* The card: drops down under the bar, inside the page margins. The wrapper lets clicks
          through; only the open card takes them, so a closed menu never blocks the page. */}
      <div className="pointer-events-none absolute inset-x-0 top-full mx-auto max-w-[1920px] px-5 pt-2 sm:px-10 lg:px-20">
        <div
          id="mega-panel"
          data-open={open ? "true" : "false"}
          onMouseEnter={() => open && show(open)}
          className="mega-panel pointer-events-auto grid max-h-[calc(100svh-var(--header-h)-1.5rem)] grid-cols-[15rem_1fr] overflow-y-auto overscroll-contain rounded-md bg-white text-foreground"
        >
          {shown === "work" ? (
            <WorkMenu key="work" />
          ) : shown === "products" ? (
            <ProductsMenu key="products" />
          ) : (
            <ResourcesMenu key="resources" />
          )}
        </div>
      </div>
    </nav>
  );
}

const group = (id: string) => productGroups.find((g) => g.id === id)!;

/** The journey's colours, in order, as in Platforms and the Products bands. */
const STEPS = [
  { id: "share", marker: "bg-accent text-accent-foreground" },
  { id: "walk", marker: "bg-warm text-white" },
  { id: "grow", marker: "bg-success text-white" },
  { id: "equip", marker: "bg-primary text-white" },
] as const;

/** Icons for the Our Work menu rows. */
const workIcons: Record<string, Icon> = {
  "Seasonal campaigns": Megaphone,
  "Case studies": StatsReport,
  "Gara Missional Bootcamp": GraduationCap,
  "Campus DS Movement": Community,
  "Training for churches": Group,
  Hackathons: Code,
  "Gara Innovation Hub": LightBulb,
  "Tools for churches": Church,
};

function WorkMenu() {
  return (
    <>
      <Intro
        eyebrow="Our work"
        line="Content, community and innovation that make disciples."
        href="/our-work"
        link="See all our work"
      />
      <div className="grid grid-cols-3 divide-x divide-foreground/10">
        {workMenu.map((col, c) => (
          <Column key={col.title} title={col.title} step={c}>
            {col.items.map((it, i) => (
              <MenuLink
                key={it.label}
                href={it.href}
                icon={workIcons[it.label] ?? Book}
                title={it.label}
                description={it.description}
                d={c + 1 + i}
              />
            ))}
          </Column>
        ))}
      </div>
    </>
  );
}

function ProductsMenu() {
  return (
    <>
      <Intro
        eyebrow="Products"
        line="One journey, from a first question to a growing faith."
        href="/products"
        link="See all products"
      />
      <div className="grid grid-cols-4 divide-x divide-foreground/10">
        {STEPS.map((st, c) => {
          const g = group(st.id);
          return (
            <Column key={st.id} title={g.homeTitle} marker={{ n: `0${c + 1}`, cls: st.marker }} step={c}>
              {g.items.map((p, i) => (
                <ProductLink key={p.name} product={p} d={c + 1 + i} />
              ))}
            </Column>
          );
        })}
      </div>
    </>
  );
}

function ResourcesMenu() {
  return (
    <>
      <Intro
        eyebrow="Resources"
        line="Help for every season, and what we have learned."
        href="/resources"
        link="Open resources"
      />
      <div className="grid grid-cols-3 divide-x divide-foreground/10">
        {resourcesMenu.map((col, c) => (
          <Column key={col.title} title={col.title} step={c}>
            {col.items.map((it, i) => (
              <MenuLink
                key={it.label}
                href={it.href}
                icon={resourceIcons[it.label] ?? Book}
                title={it.label}
                description={it.description}
                d={c + 1 + i}
              />
            ))}
          </Column>
        ))}
      </div>
    </>
  );
}

/** Rises from behind its own mask when the panel opens; d = order in the stagger. */
function Reveal({ d, className, children }: { d: number; className?: string; children: React.ReactNode }) {
  return (
    <div className={cn("mega-reveal", className)} style={{ "--d": d } as React.CSSProperties}>
      <span className="block">{children}</span>
    </div>
  );
}

/** The grey cell on the left: what this menu is, in one line, and where to see everything. */
function Intro({ eyebrow, line, href, link }: { eyebrow: string; line: string; href: string; link: string }) {
  return (
    <div className="flex flex-col justify-between gap-10 bg-muted p-7">
      <div>
        <Reveal d={0}>
          <p className="text-sm font-semibold tracking-[0.14em] text-primary/80 uppercase">{eyebrow}</p>
        </Reveal>
        <Reveal d={1} className="mt-4">
          <p className="text-2xl leading-[1.15] font-medium tracking-[-0.02em]">{line}</p>
        </Reveal>
      </div>
      <Reveal d={3}>
        <Link href={href} className="group/more inline-flex items-center gap-1.5 font-medium text-primary hover:underline">
          {link} <ArrowRight className="size-4 transition-transform duration-300 group-hover/more:translate-x-1" aria-hidden />
        </Link>
      </Reveal>
    </div>
  );
}

function Column({
  title,
  marker,
  step,
  children,
}: {
  title: string;
  /** Products only: the journey step's number in its colour. */
  marker?: { n: string; cls: string };
  step: number;
  children: React.ReactNode;
}) {
  return (
    <div className="px-3 pt-7 pb-5">
      <Reveal d={step}>
        <p className="flex items-center gap-2.5 px-3 text-[0.95rem] font-semibold">
          {marker && (
            <span className={cn("grid size-7 shrink-0 place-items-center rounded-full text-xs tabular-nums", marker.cls)}>
              {marker.n}
            </span>
          )}
          {title}
        </p>
      </Reveal>
      <span aria-hidden className="mega-line mx-3 mt-4 mb-2 block h-px bg-foreground/10" style={{ "--d": step } as React.CSSProperties} />
      <ul>{children}</ul>
    </div>
  );
}

function MenuLink({
  href,
  icon: Icon,
  title,
  description,
  badge,
  logo,
  d,
}: {
  href: string;
  icon: Icon;
  logo?: StaticImageData;
  title: string;
  description?: string;
  badge?: string;
  d: number;
}) {
  return (
    <li>
      <Reveal d={d}>
        <Link
          href={href}
          className="group/item relative flex items-start gap-3 rounded-md py-2.5 pr-7 pl-3 transition-colors duration-200 outline-none hover:bg-muted focus-visible:bg-muted"
        >
          <span className="grid size-9 shrink-0 place-items-center overflow-hidden rounded-md">
            {logo ? (
              <Image src={logo} alt="" sizes="36px" loading="eager" className="size-full object-contain" />
            ) : (
              <span className="grid size-full place-items-center bg-muted text-primary transition-colors duration-200 group-hover/item:bg-white">
                <Icon className="size-5" aria-hidden />
              </span>
            )}
          </span>
          <span className="min-w-0 flex-1">
            <span className="flex flex-wrap items-center gap-x-1.5 gap-y-0.5 pt-0.5 text-[0.95rem] leading-tight font-semibold">
              <span>{title}</span>
              {badge && <span className="shrink-0 rounded-full bg-accent px-2 py-0.5 text-[0.7rem] font-semibold text-accent-foreground">{badge}</span>}
            </span>
            {description && <span className="mt-1 block text-sm leading-snug text-muted-foreground">{description}</span>}
          </span>
          {/* the arrow slides in on hover, over the row's right edge */}
          <ArrowRight
            className="absolute top-3.5 right-2.5 size-4 -translate-x-1 text-primary opacity-0 transition-all duration-300 group-hover/item:translate-x-0 group-hover/item:opacity-100 group-focus-visible/item:translate-x-0 group-focus-visible/item:opacity-100"
            aria-hidden
          />
        </Link>
      </Reveal>
    </li>
  );
}

function ProductLink({ product, d }: { product: Product; d: number }) {
  return (
    <MenuLink
      d={d}
      href={productPath(product)}
      icon={productIcons[product.name] ?? Sparks}
      logo={productLogos[product.name]}
      title={product.name.replace(" (TMM)", "")}
      description={product.tagline}
      badge={product.status !== "Live" ? "Soon" : undefined}
    />
  );
}
