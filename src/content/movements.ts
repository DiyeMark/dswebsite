/** Movements and gatherings — the people behind the work. Photo-led, few words. */
import { photos, type Media } from "./media";

export type Movement = {
  title: string;
  stat: string;
  caption: string;
  /** One or two sentences for the split Movements section. */
  text: string;
  /** Up to three figures, shown as rows: value, then what it counts. */
  figures: { value: string; label: string }[];
  /** Background of the photo side while this movement is in view. */
  color: string;
  photo: Media;
  href?: string;
};

export const movements: Movement[] = [
  {
    title: "Campus movement",
    stat: "110 leaders · 29 universities",
    caption: "National Campus DS Leaders Summit, 2026",
    text: "Digital Strategy teams on university campuses across Ethiopia. They meet online every month and gather once a year to plan the next one.",
    figures: [
      { value: "110", label: "Leaders at the 2026 national summit" },
      { value: "29", label: "Universities represented" },
      { value: "29", label: "Active campus teams in 2025" },
    ],
    color: "#12355b",
    photo: photos.campusSummit2026,
    href: "/our-work/campus-movement",
  },
  {
    title: "Gara Missional Bootcamp",
    stat: "328 young creatives trained",
    caption: "Three cohorts, 2025–2026",
    text: "Young creatives spend a season at Gara Innovation Hub learning to tell the gospel story well, then take it back to their churches and feeds.",
    figures: [
      { value: "328", label: "Young creatives trained" },
      { value: "176", label: "In the July–August 2026 cohort" },
      { value: "3", label: "Cohorts since 2025" },
    ],
    color: "#e3a92b",
    photo: photos.bootcampClosing2026,
    href: "/our-work/bootcamp",
  },
  {
    title: "#HACKADDIS",
    stat: "80 builders · 9 projects",
    caption: "Hackathon at Gara, 2025",
    text: "A hackathon at Gara where Christian developers and designers build tools for the mission in a single weekend.",
    figures: [
      { value: "80", label: "Builders in 2025" },
      { value: "9", label: "Projects built" },
    ],
    color: "#a8461f",
    photo: photos.hackaddis2025,
    href: "/our-work/hackathons",
  },
  {
    title: "Training in churches",
    stat: "36,000+ trained since 2022",
    caption: "Digital Mission, Purity and Parenting",
    text: "We train church members, youth and parents in Digital Mission, Digital Purity and Digital Parenting, so every church can reach people online.",
    figures: [
      { value: "36,000+", label: "People trained since 2022" },
      { value: "4,516", label: "Trained in January–September 2026" },
      { value: "216", label: "Full Gospel churches trained in 2024" },
    ],
    color: "#2f6b4f",
    photo: photos.churchTraining,
    href: "/for-churches",
  },
  {
    title: "GMIS meetups",
    stat: "270+ innovators",
    caption: "Developers, creators and influencers, 2025",
    text: "Gara Missional Innovators Summit meetups bring Christian developers, content creators and influencers together around one mission.",
    figures: [
      { value: "100+", label: "Developers, April 2025" },
      { value: "~120", label: "Content creators, May 2025" },
      { value: "50", label: "Influencers, June 2025" },
    ],
    color: "#1e4174",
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
  /**
   * The report's PDF, read as a flipbook from the bookshelf.
   * Put the file in /public/reports/ and set e.g. "/reports/ds-report-2025.pdf".
   * Left empty, the shelf shows "PDF coming soon" for that year.
   */
  pdf?: string;
  /** First page of the PDF, shown as the front cover on the shelf (e.g. "/reports/covers/ds-report-2025.jpg"). */
  cover?: string;
  /** Book on the shelf: cloth colour and spine thickness (px). */
  book: { color: string; thickness: number };
}[] = [
  { year: "2026", headline: "January–September", stats: ["48.5M impressions", "48,438 decisions"], photo: photos.bootcampClosing2026, book: { color: "#12355b", thickness: 44 } },
  { year: "2025", headline: "Annual report", stats: ["53M impressions", "12,515 trained"], photo: photos.campusSummit2025, pdf: "/reports/ds-report-2025.pdf", cover: "/reports/covers/ds-report-2025.jpg", book: { color: "#094532", thickness: 46 } },
  { year: "2024", headline: "Annual report", stats: ["24M impressions", "14,648 connected to mentors"], photo: photos.hackaddis2024, pdf: "/reports/ds-report-2024.pdf", cover: "/reports/covers/ds-report-2024.jpg", book: { color: "#b3a6e6", thickness: 42 } },
  { year: "2023", headline: "Annual report", stats: ["16.5M impressions", "66,740 decisions"], photo: photos.campusRetreat2023, pdf: "/reports/ds-report-2023.pdf", cover: "/reports/covers/ds-report-2023.jpg", book: { color: "#2b1d17", thickness: 50 } },
  { year: "2022", headline: "Annual report", stats: ["21M impressions", "9,431 trained"], photo: photos.regionalSummit2022, pdf: "/reports/ds-report-2022.pdf", cover: "/reports/covers/ds-report-2022.jpg", book: { color: "#1f4e9c", thickness: 40 } },
];
