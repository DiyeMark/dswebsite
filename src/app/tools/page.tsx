import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "iconoir-react";
import { pageMeta } from "@/lib/meta";
import { Container } from "@/components/site/container";
import { CtaBand } from "@/components/site/cta-band";
import { ToolStrip } from "@/components/site/tool-strip";

export const metadata: Metadata = pageMeta("Tools", "Tools that help church, ministry and campus leaders serve their people: Yotor, MyFellow, Turumba, event management, EasyGive and Hulentenawi.");

/**
 * Tools: the full-width strip of tool posters (loops, drifts, can be dragged
 * or swiped; hover shows what each one is), moved here from the homepage in
 * Dec 2026 to keep it short.
 */
export default function ToolsPage() {
  return (
    <>
      <section aria-labelledby="tools-title" className="overflow-hidden pt-10 pb-24 sm:pt-16 sm:pb-32">
        <Container className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm font-semibold tracking-[0.14em] text-primary/80 uppercase">Tools</p>
            <h1 id="tools-title" className="mt-4 max-w-3xl text-4xl leading-[1.02] font-medium tracking-[-0.03em] sm:text-6xl">
              For churches, ministries and campuses
            </h1>
            <p className="mt-5 max-w-xl text-muted-foreground sm:text-lg">Tools that help leaders serve their people.</p>
          </div>
          <Link href="/products#equip" className="inline-flex shrink-0 items-center gap-1.5 font-medium text-primary hover:underline md:mb-1">
            See them on Products <ArrowRight className="size-4" aria-hidden />
          </Link>
        </Container>
        <div className="mt-12 sm:mt-16">
          <ToolStrip />
        </div>
      </section>
      <CtaBand
        title="Bring these tools to your church"
        primary={{ label: "Get in touch", href: "/partner#church" }}
        secondary={{ label: "Training for churches", href: "/for-churches#training" }}
      />
    </>
  );
}
