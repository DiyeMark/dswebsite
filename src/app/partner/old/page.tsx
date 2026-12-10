import type { Metadata } from "next";
import { pageMeta } from "@/lib/meta";
import { Container } from "@/components/site/container";
import { PartnerForm } from "@/components/site/partner-form";
import { PartnerHero } from "@/components/site/partner-hero";

export const metadata: Metadata = {
  ...pageMeta("Partner With Us (old)", "The earlier Partner with us page, kept for reference."),
  // kept, not published: no search engines, no links, not in the sitemap
  robots: { index: false, follow: false },
};

/**
 * OLD: the earlier Partner with us page (choose one of four ways, then a
 * longer form), saved when /partner became the simple form in Dec 2026.
 * Nothing links here; to bring it back, copy this page over /partner.
 */
export default function OldPartnerPage() {
  return (
    <>
      <PartnerHero />
      <Container className="pb-24 sm:pb-32">
        <PartnerForm />
      </Container>
    </>
  );
}
