import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { Container } from "./container";
import { HeaderShell } from "./header-shell";
import { Logo } from "./logo";
import { MegaNav } from "./mega-nav";
import { MobileMenu } from "./mobile-menu";

/**
 * Transparent header. Page content starts underneath it (see --header-h in globals.css).
 * Wide screens: logo on the left, the menu centred in a frosted glass bar, buttons on the right.
 */
export function Header() {
  return (
    <HeaderShell>
      <Container className="site-header-bar grid h-16 grid-cols-[1fr_auto] items-center gap-6 lg:h-20 xl:grid-cols-[1fr_auto_1fr]">
        {/* Past the hero the logo slides away while scrolling down (it would sit on top of
            the content) and comes back on the way up; keyboard focus always shows it. */}
        <div className="justify-self-start transition-[opacity,translate] duration-300 ease-out group-data-[logo-hidden=true]/header:pointer-events-none group-data-[logo-hidden=true]/header:-translate-y-3 group-data-[logo-hidden=true]/header:opacity-0 group-data-[logo-hidden=true]/header:focus-within:pointer-events-auto group-data-[logo-hidden=true]/header:focus-within:translate-y-0 group-data-[logo-hidden=true]/header:focus-within:opacity-100 motion-reduce:transition-none">
          <Logo />
        </div>
        <MegaNav />
        <div className="flex items-center gap-2 justify-self-end">
          {/* Give: the site's soft secondary button. On wide screens both buttons match the
              menu bar: the same height and 6px corners. */}
          <Link
            href="/give"
            className={buttonVariants({
              variant: "outline",
              size: "md",
              className:
                "hidden border-0 bg-foreground/5 hover:bg-foreground/10 sm:inline-flex xl:h-14 xl:rounded-md xl:px-6 group-data-[float=true]/header:bg-[#f4f4f4]/85 group-data-[float=true]/header:backdrop-blur-xl group-data-[overlay=true]/header:bg-white/15 group-data-[overlay=true]/header:text-white group-data-[overlay=true]/header:backdrop-blur group-data-[overlay=true]/header:hover:bg-white/25",
            })}
          >
            Give
          </Link>
          <Link
            href="/partner"
            className={buttonVariants({
              size: "md",
              className:
                "hidden sm:inline-flex xl:h-14 xl:rounded-md xl:px-6 group-data-[overlay=true]/header:bg-accent group-data-[overlay=true]/header:text-accent-foreground group-data-[overlay=true]/header:hover:bg-accent/90",
            })}
          >
            Partner with us
          </Link>
          <MobileMenu />
        </div>
      </Container>
    </HeaderShell>
  );
}
