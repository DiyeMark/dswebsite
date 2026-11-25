import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { Container } from "@/components/site/container";
import { PageHero } from "@/components/site/page-hero";
import { CtaBand } from "@/components/site/cta-band";
import { caseStudies, getCaseStudy } from "@/content/case-studies";

export function generateStaticParams() {
  return caseStudies.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: PageProps<"/impact/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  return study ? { title: study.title, description: study.summary } : {};
}

export default async function CaseStudyPage({ params }: PageProps<"/impact/[slug]">) {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) notFound();

  return (
    <>
      <PageHero eyebrow={study.kicker} title={study.title} intro={study.summary} image={study.image} />

      <Container className="py-14 sm:py-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1fr_20rem] lg:gap-16">
          <article className="max-w-2xl">
            <h2 className="text-2xl font-semibold">The challenge</h2>
            <p className="mt-3 text-lg leading-relaxed text-muted-foreground">{study.challenge}</p>

            <h2 className="mt-12 text-2xl font-semibold">What we did</h2>
            <ul className="mt-4 space-y-4">
              {study.approach.map((a) => (
                <li key={a} className="flex gap-3 text-lg leading-relaxed text-muted-foreground">
                  <span className="mt-3 size-1.5 shrink-0 rounded-full bg-accent" aria-hidden />
                  <span>{a}</span>
                </li>
              ))}
            </ul>

            {study.next && (
              <>
                <h2 className="mt-12 text-2xl font-semibold">What&apos;s next</h2>
                <p className="mt-3 text-lg leading-relaxed text-muted-foreground">{study.next}</p>
              </>
            )}

            <Link
              href="/impact#case-studies"
              className="mt-12 inline-flex items-center gap-1.5 font-medium text-primary hover:underline"
            >
              <ArrowLeft className="size-4" aria-hidden /> All case studies
            </Link>
          </article>

          <aside className="h-fit rounded-xl border bg-card p-7 lg:sticky lg:top-28">
            <h2 className="text-sm font-semibold uppercase tracking-[0.14em] text-primary/80">Results</h2>
            <dl className="mt-5 space-y-5">
              {study.results.map((r) => (
                <div key={r.label} className="flex flex-col-reverse">
                  <dt className="text-sm text-muted-foreground">{r.label}</dt>
                  <dd className="text-3xl font-semibold tracking-tight">{r.value}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-7 border-t pt-5 text-sm">
              <p className="font-semibold">Partners</p>
              <p className="mt-1 text-muted-foreground">{study.partners.join(", ")}</p>
              <p className="mt-4 font-semibold">When</p>
              <p className="mt-1 text-muted-foreground">{study.period}</p>
            </div>
          </aside>
        </div>
      </Container>

      <CtaBand
        title="Run a campaign with us"
        text="We train your people first, then reach your city together."
        primary={{ label: "Partner with us", href: "/partner" }}
      />
    </>
  );
}
