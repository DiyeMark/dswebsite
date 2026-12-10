import type { Metadata } from "next";
import { pageMeta } from "@/lib/meta";
import { ProgrammePage } from "@/components/site/programme-page";
import { programme } from "@/content/programmes";
import { site } from "@/content/site";

const p = programme("hackathons");
export const metadata: Metadata = pageMeta(p.meta.title, p.meta.description);

/** Hackathons (#HACKADDIS and campus hackathons): content in src/content/programmes.ts. */
export default function HackathonsPage() {
  return <ProgrammePage slug="hackathons" site={{ label: "#HACKADDIS site", href: site.links.hackaddis }} />;
}
