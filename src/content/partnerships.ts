import type { StaticImageData } from "next/image";
import fullGospelLogo from "@/assets/images/partners/full-gospel.png";
import kaleHiwotLogo from "@/assets/images/partners/kale-hiwot.png";
import ecfHararLogo from "@/assets/images/partners/ecf-harar.png";
/**
 * The Partnerships page: digital mission campaigns run with churches.
 * Text and figures come from the case studies (DS reports); this file only
 * picks which ones to show and the image for each.
 */
import { caseStudies, type CaseStudy } from "./case-studies";
import { photos, posters, type Media } from "./media";

export type Partnership = CaseStudy & {
  image: Media;
  /** Short label for the campaign card. */
  tag: string;
  /** true = stand-in photo; replace with a photo from this campaign before launch. */
  placeholderImage?: boolean;
};

const picks: { slug: string; tag: string; image: Media; placeholderImage?: boolean }[] = [
  {
    slug: "full-gospel-church-city-outreach",
    tag: "Campaign",
    // TODO: photo from the Ethiopian Full Gospel Church campaign (2024). Stand-in for now.
    image: photos.trainingSession,
    placeholderImage: true,
  },
  {
    slug: "hope-for-harar",
    tag: "Training",
    // Harar West Meserete Kristos Church (sign in the photo): belongs to this story.
    image: { src: photos.churchTraining.src, alt: "Young people after a Digital Strategy training at a church in Harar" },
  },
  {
    slug: "misikr-negn",
    tag: "Campaign",
    // TODO: a larger image of the campaign; the poster is only 414 px.
    image: posters.misikrNegn2023,
  },
];

export const partnerships: Partnership[] = picks.map((p) => ({
  ...caseStudies.find((c) => c.slug === p.slug)!,
  tag: p.tag,
  image: p.image,
  placeholderImage: p.placeholderImage,
}));

/**
 * Partner church logos, keyed by the church's name as written in the case
 * study. A church without one shows its initials until its logo arrives.
 * Add one by importing it from src/assets/images/partners and listing it here.
 */
export const partnerLogos: Partial<Record<string, StaticImageData>> = {
  "Ethiopian Full Gospel Church": fullGospelLogo,
  "Kale Hiwot Church": kaleHiwotLogo,
  "Kolfe Kale Hiwot Church": kaleHiwotLogo,
  "Evangelical Church Fellowship of Harar": ecfHararLogo,
};
