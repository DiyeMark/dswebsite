/**
 * Impact figures. Every number traces to a DS report (see `source`).
 * Confirmed by DS (25 Nov 2026):
 *  - "Exposed" counts impressions, not people — campaign figures included.
 *  - 2024: Connected 14,648 and Trained 5,217.
 *  - Indicated decisions are published as reported.
 * 2026 is a part year (Jan–Sep). Its "Connected" figure (48,553 in Jan–Jun)
 * is still being checked, so it is not used in any total.
 */

export type Stat = { value: string; label: string; note?: string };

/**
 * Headline totals, January 2022 – September 2026 (sum of `yearlyMetrics` below,
 * checked against the knowledge base table, Dec 2026).
 * Connected stays 2022–2025 until the 2026 figure (49,296, marked "verify") is confirmed.
 */
export const headlineStats: Stat[] = [
  { value: "163,057,170", label: "Times our gospel content appeared on screens" },
  { value: "26,459,662", label: "Engagements: likes, shares, comments, clicks and messages" },
  { value: "259,469", label: "People who told us they decided to follow Jesus" },
  { value: "30,095", label: "People connected to a mentor" },
  { value: "40,970", label: "Believers trained and equipped as digital missionaries" },
];

export const headlinePeriod = "January 2022 to September 2026";

/** Year-by-year table for the Impact page. */
export const years = ["2022", "2023", "2024", "2025", "2026 (Jan–Sep)"] as const;

export const yearlyMetrics: { metric: string; values: (string | null)[]; note?: string }[] = [
  {
    metric: "Impressions",
    values: ["20,991,788", "16,543,537", "23,957,372", "53,027,080", "48,537,393"],
  },
  {
    metric: "Interactions",
    values: ["2,937,917", "3,654,662", "2,408,614", "6,512,080", "10,946,389"],
  },
  {
    metric: "Connected to a mentor",
    values: ["3,944", "7,299", "14,648", "4,204", null],
    note: "2026 figure is being verified.",
  },
  {
    metric: "Indicated decisions",
    values: ["62,935", "66,740", "40,264", "41,092", "48,438"],
  },
  {
    metric: "Trained and equipped",
    values: ["9,431", "9,291", "5,217", "12,515", "4,516"],
  },
];

/** "How we count" — based on the metric definitions in the 2025 report. */
export const howWeCount: { term: string; definition: string }[] = [
  {
    term: "Impressions",
    definition:
      "The number of times our content appeared on someone's screen. One person may see many posts, so impressions are not people.",
  },
  {
    term: "Interactions",
    definition: "Likes, shares, comments, clicks and messages across our websites, apps and social channels.",
  },
  {
    term: "Connected",
    definition:
      "People who wrote to us and were linked with a mentor on social media, our Telegram mentor bot or The Mentor Ministry (TMM).",
  },
  {
    term: "Indicated decisions",
    definition:
      "People who told us, through our websites or mentor bot, that they decided to follow Jesus. We cannot see every heart, which is why we offer each person a mentor and a local church.",
  },
  {
    term: "Trained and equipped",
    definition:
      "Participants in our in-person and online training, online mentors, hackathon participants and digital outreach volunteers.",
  },
];

/** Three pillar proof points (DS 2030: Content · Community · Innovation). */
export const pillarStats = {
  content: { value: "53M", label: "Gospel impressions in 2025" },
  community: { value: "110", label: "Campus leaders from 29 universities at the 2026 summit" },
  innovation: { value: "289", label: "Churches using Yotor (Sept 2026)" },
} as const;
