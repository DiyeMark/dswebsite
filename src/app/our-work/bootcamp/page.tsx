import type { Metadata } from "next";
import { pageMeta } from "@/lib/meta";
import { ProgrammePage } from "@/components/site/programme-page";
import { programme } from "@/content/programmes";
import { site } from "@/content/site";

const p = programme("bootcamp");
export const metadata: Metadata = pageMeta(p.meta.title, p.meta.description);

/** Gara Missional Bootcamp: content in src/content/programmes.ts. */
export default function BootcampPage() {
  return <ProgrammePage slug="bootcamp" site={{ label: "Bootcamp site", href: site.links.bootcamp }} />;
}
