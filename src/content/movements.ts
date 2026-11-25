/** Movements and gatherings — the people behind the work. Photo-led, few words. */
import { photos, type Media } from "./media";

export type Movement = { title: string; stat: string; caption: string; photo: Media; href?: string };

export const movements: Movement[] = [
  {
    title: "Campus movement",
    stat: "110 leaders · 29 universities",
    caption: "National Campus DS Leaders Summit, 2026",
    photo: photos.campusSummit2026,
    href: "/our-work#community",
  },
  {
    title: "Gara Missional Bootcamp",
    stat: "328 young creatives trained",
    caption: "Three cohorts, 2025–2026",
    photo: photos.bootcampClosing2026,
    href: "/gara-hub",
  },
  {
    title: "#HACKADDIS",
    stat: "80 builders · 9 projects",
    caption: "Hackathon at Gara, 2025",
    photo: photos.hackaddis2025,
    href: "/gara-hub",
  },
  {
    title: "Training in churches",
    stat: "36,000+ trained since 2022",
    caption: "Digital Mission, Purity and Parenting",
    photo: photos.churchTraining,
    href: "/for-churches",
  },
  {
    title: "GMIS meetups",
    stat: "270+ innovators",
    caption: "Developers, creators and influencers, 2025",
    photo: photos.gmis2025,
    href: "/gara-hub",
  },
];

/** Annual reports — one card per year. */
export const reports: {
  year: string;
  headline: string;
  stats: string[];
  photo: Media;
  href?: string; // TODO: link to a public PDF of each report
}[] = [
  { year: "2026", headline: "January–September", stats: ["48.5M impressions", "48,438 decisions"], photo: photos.bootcampClosing2026 },
  { year: "2025", headline: "Annual report", stats: ["53M impressions", "12,515 trained"], photo: photos.campusSummit2025 },
  { year: "2024", headline: "Annual report", stats: ["24M impressions", "14,648 connected to mentors"], photo: photos.hackaddis2024 },
  { year: "2023", headline: "Annual report", stats: ["16.5M impressions", "66,740 decisions"], photo: photos.campusRetreat2023 },
  { year: "2022", headline: "Annual report", stats: ["21M impressions", "9,431 trained"], photo: photos.regionalSummit2022 },
];
