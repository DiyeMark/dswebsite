import type { StaticImageData } from "next/image";
import fullGospelLogo from "@/assets/images/partners/full-gospel.png";
import kaleHiwotLogo from "@/assets/images/partners/kale-hiwot.png";
import ecfHararLogo from "@/assets/images/partners/ecf-harar.png";
import antsokiaLogo from "@/assets/images/partners/antsokia.png";
import cdtrcLogo from "@/assets/images/partners/cdtrc.png";
import cruLogo from "@/assets/images/partners/cru.png";
import cvLogo from "@/assets/images/partners/cv.png";
import ecfeLogo from "@/assets/images/partners/ecfe.png";
import jesusFilmLogo from "@/assets/images/partners/jesusfilm.png";
import oneHopeLogo from "@/assets/images/partners/onehope.png";
import worldVisionLogo from "@/assets/images/partners/world-vision.png";
import compassionLogo from "@/assets/images/partners/compassion.png";
import ecgbcLogo from "@/assets/images/partners/ecgbc.png";
import eecmyLogo from "@/assets/images/partners/eecmy.png";
import mkcLogo from "@/assets/images/partners/mkc.png";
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
    // day 19 poster of the campaign (#ኢየሱስ_ሰውን_ሁሉ_ይወዳል)
    image: posters.jesusLovesEveryone,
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
    // the campaign's square poster (1280 px)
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
  "Antsokia movement": antsokiaLogo,
};

/**
 * The homepage's Partnerships strip: organisations DS works with, in order,
 * by their proper names. `logo` is a file in src/assets/images/partners
 * (transparent PNG); without one the strip shows `short` in a navy circle
 * until the logo arrives. Logos marked "site" were taken from the
 * organisation's own website header (Dec 2026); swap in official files
 * from the partners when they send them.
 */
export const partnerOrgs: { name: string; short: string; logo?: StaticImageData }[] = [
  { name: "Cru", short: "Cru", logo: cruLogo }, // site
  { name: "Compassion International Ethiopia", short: "CIE", logo: compassionLogo },
  { name: "Ethiopian Kale Heywet Church", short: "EKHC", logo: kaleHiwotLogo },
  { name: "Ethiopian Full Gospel Believers' Church", short: "EFGBC", logo: fullGospelLogo },
  { name: "Ethiopian Evangelical Church Mekane Yesus", short: "EECMY", logo: eecmyLogo },
  { name: "Meserete Kristos Church", short: "MKC", logo: mkcLogo },
  { name: "Evangelical Churches Fellowship of Ethiopia", short: "ECFE", logo: ecfeLogo }, // site
  { name: "Ethiopian Council of Gospel Believers' Churches", short: "ECGBC", logo: ecgbcLogo },
  { name: "World Vision Ethiopia", short: "WV", logo: worldVisionLogo }, // site
  { name: "CV (Christian Vision)", short: "CV", logo: cvLogo }, // site
  { name: "Jesus Film Project", short: "JFP", logo: jesusFilmLogo }, // site
  { name: "OneHope", short: "OH", logo: oneHopeLogo }, // site
  // TODO: CDTRC's full name
  { name: "CDTRC", short: "CDTRC", logo: cdtrcLogo },
];
