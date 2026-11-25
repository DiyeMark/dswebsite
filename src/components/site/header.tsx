import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { mainNav, utilityNav } from "@/content/site";
import { Container } from "./container";
import { Logo } from "./logo";
import { NavLinks } from "./nav-links";
import { MobileMenu } from "./mobile-menu";

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b bg-background/90 backdrop-blur supports-[backdrop-filter]:bg-background/75">
      <div className="hidden border-b bg-muted/50 lg:block">
        <Container className="flex h-9 items-center justify-end">
          <nav aria-label="Utility">
            <NavLinks
              items={utilityNav}
              className="flex items-center gap-6 text-xs"
              linkClassName="text-muted-foreground"
            />
          </nav>
        </Container>
      </div>
      <Container className="relative flex h-16 items-center justify-between gap-6 lg:h-[4.5rem]">
        <Logo />
        <nav aria-label="Main" className="hidden lg:block">
          <NavLinks
            items={mainNav}
            className="flex items-center gap-8 text-[0.95rem]"
            linkClassName="text-foreground/75"
          />
        </nav>
        <div className="flex items-center gap-2">
          <Link href="/partner" className={buttonVariants({ size: "sm", className: "hidden sm:inline-flex" })}>
            Partner with us
          </Link>
          <MobileMenu />
        </div>
      </Container>
    </header>
  );
}
