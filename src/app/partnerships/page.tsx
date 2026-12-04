import type { Metadata } from "next";
import { pageMeta } from "@/lib/meta";
import { PartnershipShowcase } from "@/components/site/partnership-showcase";
import { CtaBand } from "@/components/site/cta-band";
import { partnerships } from "@/content/partnerships";

export const metadata: Metadata = pageMeta("Partnerships", "Digital mission campaigns we ran in partnership with churches in Ethiopia.");

/** Same design as the homepage partnership section, as the top of its own page. */
export default function PartnershipsPage() {
  return (
    <>
      <PartnershipShowcase items={partnerships} variant="page" />
      <div id="after-hero" className="relative z-10 bg-background">
        <CtaBand
          title="Run a campaign with your church"
          text="We train your people, then run a digital mission campaign with you, online and in your city."
          primary={{ label: "Partner with us", href: "/partner" }}
          secondary={{ label: "Training for churches", href: "/for-churches#training" }}
        />
      </div>
    </>
  );
}
