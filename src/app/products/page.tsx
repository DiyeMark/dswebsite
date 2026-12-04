import type { Metadata } from "next";
import { pageMeta } from "@/lib/meta";
import { CtaBand } from "@/components/site/cta-band";
import { ProductGroupBands, ProductsHero, ProductsIndex } from "@/components/site/products-sections";

export const metadata: Metadata = pageMeta("Products", "Every Digital Strategies Ethiopia platform, from a first question about God to a growing faith, plus the tools churches use to serve their people.");

/**
 * Products: the journey drawn in the hero, an index of the four parts, then
 * one bold colour band per part (gold, terracotta, green, navy) with a big
 * number on the left and the platforms as joined white cards on the right.
 * Every product keeps its anchor (/products#tesfa) for links from the menu.
 */
export default function ProductsPage() {
  return (
    <>
      <ProductsHero />
      <ProductsIndex />
      <ProductGroupBands />
      <CtaBand
        title="Build the next one with us"
        primary={{ label: "Partner with us", href: "/partner" }}
        secondary={{ label: "Give", href: "/give" }}
      />
    </>
  );
}
