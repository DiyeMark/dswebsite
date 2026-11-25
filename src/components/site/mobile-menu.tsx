"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { mainNav, utilityNav } from "@/content/site";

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
    <details ref={ref} className="group lg:hidden">
      <summary
        className="grid size-11 cursor-pointer list-none place-items-center rounded-full hover:bg-foreground/5 [&::-webkit-details-marker]:hidden"
        aria-label="Menu"
      >
        <Menu className="size-5 group-open:hidden" aria-hidden />
        <X className="hidden size-5 group-open:block" aria-hidden />
      </summary>
      <div className="absolute inset-x-0 top-full border-b bg-background shadow-lg">
        <nav aria-label="Mobile" className="mx-auto max-w-6xl px-5 py-6 sm:px-8">
          <ul className="space-y-1">
            {mainNav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="block rounded-md px-3 py-3 text-lg font-medium hover:bg-muted">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <ul className="mt-4 space-y-1 border-t pt-4">
            {utilityNav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="block rounded-md px-3 py-2.5 text-muted-foreground hover:bg-muted">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <Link href="/partner" className={buttonVariants({ size: "lg", className: "mt-6 w-full" })}>
            Partner with us
          </Link>
        </nav>
      </div>
    </details>
  );
}
