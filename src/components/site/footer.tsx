import Link from "next/link";
import { footerNav, site } from "@/content/site";
import { Container } from "./container";
import { Logo } from "./logo";

export function Footer() {
  return (
    <footer className="mt-auto border-t bg-muted/50">
      <Container className="grid grid-cols-1 gap-12 py-14 sm:py-16 lg:grid-cols-[1.4fr_repeat(3,1fr)]">
        <div className="max-w-sm">
          <Logo />
          <p className="mt-5 text-sm leading-relaxed text-muted-foreground">
            {site.name} is a department of{" "}
            <a href={site.links.gcme} className="underline underline-offset-4 hover:text-foreground">
              {site.parent}
            </a>
            , a ministry of Cru, serving in Ethiopia since 1980.
          </p>
          <p className="mt-4 text-sm font-medium">{site.tagline}</p>
        </div>
        {footerNav.map((col) => (
          <nav key={col.title} aria-label={col.title}>
            <h2 className="text-sm font-semibold">{col.title}</h2>
            <ul className="mt-4 space-y-2.5 text-sm text-muted-foreground">
              {col.items.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="hover:text-foreground">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </Container>
      <Container className="flex flex-col gap-2 border-t py-6 text-xs text-muted-foreground sm:flex-row sm:justify-between">
        <p>© {site.parent}. All rights reserved.</p>
        <p>
          {site.contact.city} · <a href={`mailto:${site.contact.email}`} className="hover:text-foreground">{site.contact.email}</a>
        </p>
      </Container>
    </footer>
  );
}
