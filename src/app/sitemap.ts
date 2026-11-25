import type { MetadataRoute } from "next";
import { caseStudies } from "@/content/case-studies";
import { site } from "@/content/site";

const pages = ["", "/our-work", "/impact", "/for-churches", "/gara-hub", "/partner", "/resources", "/about", "/give"];

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...pages.map((p) => ({ url: `${site.url}${p}` })),
    ...caseStudies.map((c) => ({ url: `${site.url}/impact/${c.slug}` })),
  ];
}
