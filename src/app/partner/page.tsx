import type { Metadata } from "next";
import { pageMeta } from "@/lib/meta";
import { Container } from "@/components/site/container";
import { PartnerSimpleForm } from "@/components/site/partner-simple-form";
import { PartnerHero } from "@/components/site/partner-hero";

export const metadata: Metadata = pageMeta("Partner With Us", "Ways for ministries, churches, creators, technologists and mentors to partner with Digital Strategies Ethiopia.");

/**
 * Partner with us: the verse beside a small fan of photos, then one simple
 * form (name, email, phone, how they would like to partner) and a thank-you.
 * No full-screen hero: the page is for acting. The earlier page, with four
 * ways to choose from and a longer form, is kept at /partner/old.
 */
export default function PartnerPage() {
  return (
    <>
      <PartnerHero />
      <Container className="pb-24 sm:pb-32">
        <PartnerSimpleForm />
      </Container>
    </>
  );
}
