"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, NavArrowDown, Xmark } from "iconoir-react";
import { buttonVariants } from "@/components/ui/button";
import { mainNav, resourcesMenu, workMenu } from "@/content/site";
import { productGroups, productPath } from "@/content/products";

/**
 * Mobile menu built on <details>, so it works without JavaScript.
 * The script only closes it after navigation.
 */
export function MobileMenu() {
  const ref = useRef<HTMLDetailsElement>(null);
  const pathname = usePathname();
  useEffect(() => {
    if (ref.current) ref.current.open = false;
  }, [pathname]);

  return (
    <details ref={ref} className="group xl:hidden">
      <summary
        className="grid size-11 cursor-pointer list-none place-items-center rounded-full hover:bg-foreground/5 group-data-[float=true]/header:bg-[#f4f4f4]/85 group-data-[float=true]/header:backdrop-blur-xl group-data-[overlay=true]/header:hover:bg-white/10 [&::-webkit-details-marker]:hidden"
        aria-label="Menu"
      >
        <Menu className="size-5 group-open:hidden" aria-hidden />
        <Xmark className="hidden size-5 group-open:block" aria-hidden />
      </summary>
      <div className="absolute inset-x-0 top-full max-h-[calc(100svh-4rem)] overflow-y-auto border-b bg-background shadow-lg">
        <nav aria-label="Mobile" className="mx-auto max-w-[1920px] px-5 py-6 text-foreground sm:px-10">
          <ul className="space-y-1">
            {mainNav.map((item) =>
              item.menu ? (
                <li key={item.label}>
                  <details className="group/sub">
                    <summary className="flex cursor-pointer list-none items-center justify-between rounded-md px-3 py-3 text-lg font-medium hover:bg-muted [&::-webkit-details-marker]:hidden">
                      {item.label}
                      <NavArrowDown className="size-5 transition-transform group-open/sub:rotate-180" aria-hidden />
                    </summary>
                    <div className="space-y-4 px-3 pt-1 pb-3">
                      {(item.menu === "products"
                        ? productGroups.map((g) => ({
                            title: g.homeTitle,
                            items: g.items.map((p) => ({ label: p.name.replace(" (TMM)", ""), href: productPath(p) })),
                          }))
                        : item.menu === "work"
                          ? workMenu
                          : resourcesMenu
                      ).map((col) => (
                        <div key={col.title}>
                          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-muted-foreground">{col.title}</p>
                          <ul className="mt-1.5">
                            {col.items.map((it) => (
                              <li key={it.label}>
                                <a href={it.href} className="block rounded-md py-1.5 text-foreground/85 hover:text-foreground">
                                  {it.label}
                                </a>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                      <Link href={item.href} className="block font-medium text-primary">
                        {item.menu === "products" ? "See all products" : item.menu === "work" ? "See all our work" : "All resources"} →
                      </Link>
                    </div>
                  </details>
                </li>
              ) : (
                <li key={item.label}>
                  <Link href={item.href} className="block rounded-md px-3 py-3 text-lg font-medium hover:bg-muted">
                    {item.label}
                  </Link>
                </li>
              ),
            )}
          </ul>
          <div className="mt-6 grid grid-cols-2 gap-2">
            <Link
              href="/give"
              className={buttonVariants({ variant: "outline", size: "lg", className: "border-0 bg-foreground/5 hover:bg-foreground/10" })}
            >
              Give
            </Link>
            <Link href="/partner" className={buttonVariants({ size: "lg" })}>
              Partner with us
            </Link>
          </div>
        </nav>
      </div>
    </details>
  );
}
