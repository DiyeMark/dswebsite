import type { Metadata } from "next";
import { ArrowUpRight, HeartHandshake } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { PageHero } from "@/components/site/page-hero";
import { Section } from "@/components/site/section";
import { productGroups } from "@/content/products";

export const metadata: Metadata = {
  title: "Find help & resources",
  description: "Our websites, apps and support services for anyone exploring faith, going through a hard time or growing as a believer.",
};

export default function ResourcesPage() {
  return (
    <>
      <PageHero
        eyebrow="Find help & resources"
        title="Our websites, apps and support"
        intro="Whether you have questions about God, are going through a hard time, or want to grow in your faith, there is a place for you here."
      />

      <Section className="pb-0 sm:pb-0">
        <div className="flex gap-4 rounded-xl border-l-4 border-accent bg-accent/10 p-6">
          <HeartHandshake className="mt-0.5 size-6 shrink-0 text-foreground" aria-hidden />
          <div>
            <h2 className="font-semibold">Going through something hard right now?</h2>
            <p className="mt-1 leading-relaxed text-muted-foreground">
              You are not alone. Gemenaye&apos;s trained mentors are here to listen. If you are in immediate danger,
              please contact local emergency services or someone you trust now.
              {/* TODO: add Gemenaye's direct contact and crisis referral details. */}
            </p>
          </div>
        </div>
      </Section>

      {productGroups.map((group) => (
        <Section key={group.title} title={group.title} intro={group.intro} className="py-12 sm:py-16">
          <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {group.items.map((p) => {
              const body = (
                <>
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="text-lg font-semibold">{p.name}</h3>
                    {p.href && <ArrowUpRight className="size-5 shrink-0 text-muted-foreground" aria-hidden />}
                  </div>
                  <p className="mt-2 leading-relaxed text-muted-foreground">{p.description}</p>
                  <div className="mt-auto flex flex-wrap gap-2 pt-5">
                    {p.language && <Badge variant="muted">{p.language}</Badge>}
                    {p.status !== "Live" && <Badge variant="accent">{p.status}</Badge>}
                  </div>
                </>
              );
              return (
                <li key={p.name}>
                  {p.href ? (
                    <a
                      href={p.href}
                      className="flex h-full flex-col rounded-xl border bg-card p-6 transition-colors hover:border-primary/40"
                    >
                      {body}
                    </a>
                  ) : (
                    <div className="flex h-full flex-col rounded-xl border bg-card p-6">{body}</div>
                  )}
                </li>
              );
            })}
          </ul>
        </Section>
      ))}
    </>
  );
}
