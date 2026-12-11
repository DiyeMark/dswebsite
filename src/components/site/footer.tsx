import Image from "next/image";
import Link from "next/link";
import { ArrowUp } from "iconoir-react";
import { cn } from "@/lib/utils";
import logoWhite from "@/assets/images/brand/ds-logo-white.png";
import { footerNav, site } from "@/content/site";
import { buttonVariants } from "@/components/ui/button";
import { Container } from "./container";
import { UncoverReveal } from "./uncover-reveal";

/**
 * Black footer with gold accents. On wide screens it stays pinned to the bottom
 * behind the page, so the closing photo scrolls up and uncovers it (main is z-10
 * above it in layout.tsx). Headings and links fade up one after another as it is
 * uncovered (data-reveal = order). The connect column ends with "contact us":
 * the office (linked to the map) and the office phone numbers.
 */
export function Footer() {
  const email = site.contact.email.includes("TODO") ? null : site.contact.email;
  const { office, phones } = site.contact;
  const columns = [
    ...footerNav,
    {
      title: "Connect",
      items: [
        ...(email ? [{ label: email, href: `mailto:${email}` }] : []),
        { label: "About us", href: "/about" },
        { label: "Resources", href: "/resources" },
        { label: "GCME ↗", href: site.links.gcme },
      ],
    },
  ];

  return (
    <footer className="mt-auto bg-[#0a0a0a] text-white lg:sticky lg:bottom-0 lg:z-0">
      <UncoverReveal>
        {/* One grid: logo · columns · button on top, copyright and back to top at the bottom */}
        <Container className="grid min-h-[30rem] grid-cols-1 gap-x-12 gap-y-12 pt-14 pb-8 xl:min-h-[34rem] xl:grid-cols-[1fr_auto_1fr] xl:grid-rows-[auto_1fr_auto] xl:gap-y-0 xl:pt-16">
          <div data-reveal="0">
            <Link href="/" aria-label={`${site.name}, home`} className="inline-flex">
              <Image src={logoWhite} alt="" sizes="220px" className="h-11 w-auto xl:h-12" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-x-8 gap-y-10 sm:grid-cols-3 xl:grid-cols-[repeat(3,max-content)] xl:gap-x-14 xl:pb-16 2xl:gap-x-28">
            {columns.map((col, i) => (
              <nav key={col.title} aria-label={col.title}>
                <h2 data-reveal={i + 1} className={HEADING}>
                  <span aria-hidden className="size-5 rounded-[3px] bg-accent" />
                  {col.title}
                </h2>
                <ul className="mt-6 space-y-2.5">
                  {col.items.map((item, j) => (
                    <li key={item.label} data-reveal={i + 1 + (j + 1) * 0.5}>
                      {item.href ? (
                        <FooterLink href={item.href}>{item.label}</FooterLink>
                      ) : (
                        <span className="text-xl font-semibold tracking-[-0.01em] whitespace-nowrap text-white/40">{item.label}</span>
                      )}
                    </li>
                  ))}
                </ul>
                {col.title === "Connect" && (
                  <>
                    <h2 data-reveal={i + 3} className={cn(HEADING, "mt-12")}>
                      <span aria-hidden className="size-5 rounded-[3px] bg-accent" />
                      Contact us
                    </h2>
                    {/* fixed width so the column stays narrow; on wide screens each line stays whole and may run past it */}
                    <address data-reveal={i + 3.5} className="mt-6 space-y-5 text-xl leading-snug font-semibold tracking-[-0.01em] text-white/55 not-italic xl:w-52 xl:text-lg">
                      <p className="xl:whitespace-nowrap">
                        <a href={office.map} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-white">
                          {office.building} ↗<span className="sr-only"> (opens Google Maps)</span>
                        </a>
                        <br />
                        {office.org}
                        <br />
                        {office.unit}
                        <br />
                        {site.contact.city}
                      </p>
                      <p className="xl:whitespace-nowrap">
                        {phones.map((n, k) => (
                          <span key={n}>
                            {k > 0 && <br />}
                            <a href={`tel:${n}`} className="transition-colors hover:text-white">
                              {n.replace(/^(\+251)(\d{3})(\d{3})(\d{3})$/, "$1 $2 $3 $4")}
                            </a>
                          </span>
                        ))}
                      </p>
                    </address>
                  </>
                )}
              </nav>
            ))}
          </div>

          {/* Partner with us, and Give under it at the same width */}
          <div data-reveal="1" className="grid w-fit content-start gap-3 xl:justify-self-end">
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
            <Link
              href="/give"
              className={buttonVariants({
                variant: "outline",
                size: "lg",
                className: "border-white/25 text-white hover:border-white/50 hover:bg-white/10",
              })}
            >
              Give
            </Link>
          </div>

          <p data-reveal="6" className="self-end text-xl font-semibold whitespace-nowrap text-white/45 xl:row-start-3">
            © 2026 {site.parentShort}
          </p>
          <a
            href="#main"
            data-reveal="6"
            className="inline-flex items-center gap-2 self-end justify-self-start text-xl font-semibold text-white hover:text-accent xl:col-start-3 xl:row-start-3 xl:justify-self-end"
          >
            <ArrowUp className="size-5" aria-hidden /> Back to top
          </a>
        </Container>
      </UncoverReveal>
    </footer>
  );
}

const HEADING = "flex items-center gap-3 text-[2rem] leading-none font-bold tracking-[-0.03em] whitespace-nowrap text-white";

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
