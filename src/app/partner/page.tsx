import type { Metadata } from "next";
import { pageMeta } from "@/lib/meta";
import { Container } from "@/components/site/container";
import { PartnerForm } from "@/components/site/partner-form";
import { PartnerHero } from "@/components/site/partner-hero";

export const metadata: Metadata = pageMeta("Partner With Us", "Ways for ministries, churches, creators, technologists and mentors to partner with Digital Strategies Ethiopia.");

/**
 * Partner with us: the verse beside a small fan of photos, then choosing a way
 * and the form. No full-screen hero: the page is for acting.
 */
export default function PartnerPage() {
  return (
    <>
      <PartnerHero />
      <Container className="pb-24 sm:pb-32">
        <PartnerForm />
      </Container>
    </>
  );
}
