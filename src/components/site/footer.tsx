import Image from "next/image";
import Link from "next/link";
import { ArrowUp } from "iconoir-react";
import logoWhite from "@/assets/images/brand/ds-logo-white.png";
import { footerNav, site } from "@/content/site";
import { buttonVariants } from "@/components/ui/button";
import { Container } from "./container";
import { UncoverReveal } from "./uncover-reveal";

/**
 * Black footer with gold accents. On wide screens it stays pinned to the bottom
 * behind the page, so the closing photo scrolls up and uncovers it (main is z-10
 * above it in layout.tsx). Headings and links fade up one after another as it is
 * uncovered (data-reveal = order).
 */
export function Footer() {
  const email = site.contact.email.includes("TODO") ? null : site.contact.email;
  const columns = [
    ...footerNav,
    {
      title: "Connect",
      items: [
        ...(email ? [{ label: email, href: `mailto:${email}` }] : []),
        { label: "About us", href: "/about" },
        { label: "Resources", href: "/resources" },
        { label: "GCME ↗", href: site.links.gcme },
        { label: site.contact.city, href: "" },
      ],
    },
  ];

  return (
    <footer className="mt-auto bg-[#0a0a0a] text-white lg:sticky lg:bottom-0 lg:z-0">
      <UncoverReveal>
        {/* One grid: logo · columns · button on top, copyright · back to top · name at the bottom */}
        <Container className="grid min-h-[30rem] grid-cols-1 gap-x-12 gap-y-12 pt-14 pb-8 xl:min-h-[34rem] xl:grid-cols-[1fr_auto_1fr] xl:grid-rows-[auto_1fr_auto] xl:gap-y-0 xl:pt-16">
          <div data-reveal="0">
            <Link href="/" aria-label={`${site.name}, home`} className="inline-flex">
              <Image src={logoWhite} alt="" sizes="220px" className="h-11 w-auto xl:h-12" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-x-8 gap-y-10 sm:grid-cols-3 xl:grid-cols-[repeat(3,max-content)] xl:gap-x-20 2xl:gap-x-28">
            {columns.map((col, i) => (
              <nav key={col.title} aria-label={col.title}>
                <h2 data-reveal={i + 1} className="flex items-center gap-3 text-[2rem] leading-none font-bold tracking-[-0.03em] whitespace-nowrap text-white lowercase">
                  <span aria-hidden className="size-5 rounded-[3px] bg-accent" />
                  {col.title}
                </h2>
                <ul className="mt-6 space-y-2.5">
                  {col.items.map((item, j) => (
                    <li key={item.label} data-reveal={i + 1 + (j + 1) * 0.5} className={item.label.includes("GCME") ? undefined : "lowercase"}>
                      {item.href ? (
                        <FooterLink href={item.href}>{item.label}</FooterLink>
                      ) : (
                        <span className="text-xl font-semibold tracking-[-0.01em] whitespace-nowrap text-white/40">{item.label}</span>
                      )}
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>

          <div data-reveal="1" className="xl:justify-self-end">
            <Link
              href="/partner"
              className={buttonVariants({
                variant: "accent",
                size: "lg",
                className: "shadow-[0_0_32px_-4px_rgb(227_169_43/0.55)]",
              })}
            >
              Partner with us
            </Link>
          </div>

          <p data-reveal="6" className="self-end text-xl font-semibold whitespace-nowrap text-white/45 xl:row-start-3">
            © 2026 {site.parentShort}
          </p>
          <a
            href="#main"
            data-reveal="6"
            className="inline-flex items-center gap-2 self-end justify-self-start text-xl font-semibold text-white lowercase hover:text-accent xl:row-start-3 xl:justify-self-center"
          >
            <ArrowUp className="size-5" aria-hidden /> back to top
          </a>
          <p data-reveal="6" className="self-end text-xl font-semibold whitespace-nowrap text-white/45 lowercase xl:row-start-3 xl:text-right">
            {site.name}
          </p>
        </Container>
      </UncoverReveal>
    </footer>
  );
}

function FooterLink({ href, children }: { href: string; children: React.ReactNode }) {
  const cls = "whitespace-nowrap text-xl font-semibold tracking-[-0.01em] text-white/55 transition-colors hover:text-white";
  if (href.startsWith("http") || href.startsWith("mailto:")) {
    const external = href.startsWith("http");
    return (
      <a href={href} className={cls} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={cls}>
      {children}
    </Link>
  );
}
