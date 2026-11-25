import type { Metadata } from "next";
import { PageHero } from "@/components/site/page-hero";
import { Section } from "@/components/site/section";
import { PartnerForm } from "@/components/site/partner-form";
import { partnerIntro, segments } from "@/content/partner";
import { photos } from "@/content/media";

export const metadata: Metadata = {
  title: "Partner With Us",
  description: "Ways for ministries, churches, creators, technologists and mentors to partner with Digital Strategies Ethiopia.",
};

export default function PartnerPage() {
  return (
    <>
      <PageHero eyebrow="Partner with us" title={partnerIntro.quote} intro={partnerIntro.text} image={photos.garaOpening2024} />
      <Section>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
          <div>
            <h2 className="text-2xl font-semibold">Four ways to partner</h2>
            <ul className="mt-6 space-y-6">
              {segments.map((s) => (
                <li key={s.id} id={s.id} className="scroll-mt-28 border-l-2 border-accent pl-5">
                  <h3 className="font-semibold">{s.title}</h3>
                  <p className="mt-1.5 text-[0.95rem] leading-relaxed text-muted-foreground">{s.text}</p>
                </li>
              ))}
            </ul>
          </div>
          <div className="relative">
            <PartnerForm />
            <noscript>
              <p className="mt-4 text-sm text-muted-foreground">
                This form needs JavaScript. You can also email us directly.
              </p>
            </noscript>
          </div>
        </div>
      </Section>
    </>
  );
}
