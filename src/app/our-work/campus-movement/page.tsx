import type { Metadata } from "next";
import { pageMeta } from "@/lib/meta";
import { ProgrammePage } from "@/components/site/programme-page";
import { programme } from "@/content/programmes";

const p = programme("campus-movement");
export const metadata: Metadata = pageMeta(p.meta.title, p.meta.description);

/** Campus DS Movement: content in src/content/programmes.ts. */
export default function CampusMovementPage() {
  return <ProgrammePage slug="campus-movement" />;
}
