import type { Metadata } from "next";
import { Globe, MapPin } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { PageHero } from "@/components/site/page-hero";
import { Section } from "@/components/site/section";
import { site } from "@/content/site";
import { photos } from "@/content/media";

export const metadata: Metadata = {
  title: "Give",
  description: "Support Digital Strategies Ethiopia from Ethiopia or from anywhere in the world.",
};

const options = [
  {
    icon: MapPin,
    title: "Giving from Ethiopia",
    text: "Give through EasyGive, our gospel-centred giving platform built on trusted local payment systems. Support missionaries, digital ministry and outreach directly.",
    cta: "Give with EasyGive",
    href: site.links.easyGive,
  },
  {
    icon: Globe,
    title: "Giving from abroad",
    text: "Partners outside Ethiopia can give securely to Digital Strategies Ethiopia from anywhere in the world.",
    cta: "Give internationally",
    href: site.links.giveInternational,
  },
];

export default function GivePage() {
  return (
    <>
      <PageHero
        eyebrow="Give"
        title="Turn everyday generosity into mission impact"
        intro="Your gift helps us reach the next generation with the gospel and walk with every person who reaches out."
        image={photos.bootcampClosing2026}
      />
      <Section>
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {options.map((o) => (
            <div key={o.title} className="flex flex-col rounded-xl border bg-card p-8 sm:p-10">
              <o.icon className="size-6 text-primary" aria-hidden />
              <h2 className="mt-5 text-2xl font-semibold">{o.title}</h2>
              <p className="mt-3 leading-relaxed text-muted-foreground">{o.text}</p>
              <a href={o.href} className={buttonVariants({ size: "lg", className: "mt-8 self-start" })}>
                {o.cta}
              </a>
            </div>
          ))}
        </div>
        <p className="mt-8 text-sm text-muted-foreground">
          Want to give to a specific programme, such as Gara Innovation Hub or mentor training?{" "}
          <a href="/partner#ministry" className="underline underline-offset-4 hover:text-foreground">
            Talk to us
          </a>
          .
        </p>
      </Section>
    </>
  );
}
