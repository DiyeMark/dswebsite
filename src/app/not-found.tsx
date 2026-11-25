import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { Container } from "@/components/site/container";

export default function NotFound() {
  return (
    <Container className="py-28 text-center">
      <p className="text-sm font-semibold uppercase tracking-[0.14em] text-primary/80">Page not found</p>
      <h1 className="mt-3 text-4xl font-semibold">We couldn&apos;t find that page</h1>
      <p className="mt-4 text-muted-foreground">Looking for one of our apps or support services?</p>
      <div className="mt-8 flex justify-center gap-3">
        <Link href="/" className={buttonVariants()}>
          Go home
        </Link>
        <Link href="/resources" className={buttonVariants({ variant: "outline" })}>
          Find help & resources
        </Link>
      </div>
    </Container>
  );
}
