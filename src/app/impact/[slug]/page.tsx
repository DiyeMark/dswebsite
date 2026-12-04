import type { Metadata } from "next";
import { pageMeta } from "@/lib/meta";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { CtaBand } from "@/components/site/cta-band";
import { CaseStudyView } from "@/components/site/case-study-view";
import { caseStudies, getCaseStudy } from "@/content/case-studies";

export function generateStaticParams() {
  return caseStudies.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: PageProps<"/impact/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  return study ? pageMeta(study.title.split(":")[0], study.summary) : {};
}

// Every case study is prerendered by generateStaticParams. The slug is read
// inside a Suspense boundary so navigations get an instant shell (the closing
// band) even before the URL data resolves.
export default function CaseStudyPage({ params }: PageProps<"/impact/[slug]">) {
  return (
    <>
      <Suspense fallback={<CaseStudyFallback />}>
        <CaseStudy params={params} />
      </Suspense>

      <CtaBand
        title="Run a campaign with us"
        primary={{ label: "Partner with us", href: "/partner" }}
      />
    </>
  );
}

function CaseStudyFallback() {
  return <div aria-hidden className="min-h-[70svh] animate-pulse bg-muted" />;
}

async function CaseStudy({ params }: { params: PageProps<"/impact/[slug]">["params"] }) {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) notFound();
  const at = caseStudies.findIndex((c) => c.slug === slug);
  const next = caseStudies[(at + 1) % caseStudies.length];
  return <CaseStudyView study={study} next={next} />;
}
