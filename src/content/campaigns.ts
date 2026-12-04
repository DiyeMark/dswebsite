/**
 * Seasonal campaigns for the homepage carousel. Figures come from the DS reports
 * via the knowledge base campaign table (Dec 2026). "Impressions" = exposed
 * (confirmed by DS). One poster per campaign.
 */
import { posters, type Media } from "./media";

export type Campaign = {
  name: string;
  hashtag: string;
  /** English meaning of the hashtag, shown as the caption on the poster. */
  meaning: string;
  /** Season and year, e.g. "Easter 2026". */
  when: string;
  /** Dates or length, from the report. */
  dates: string;
  description: string;
  /** Up to three figures shown in the detail panel, in order. */
  stats: { label: string; value: string }[];
  poster: Media;
};

export const campaigns: Campaign[] = [
  {
    name: "Tesfa Easter",
    hashtag: "#በደም_የተጻፈ_ፍቅር",
    meaning: "Love written in blood",
    when: "Easter 2026",
    dates: "10 days at Easter",
    description:
      "Ten days on Tesfa telling the Easter story as love written in blood, with a mentor a message away for anyone who wanted to talk.",
    stats: [
      { label: "Impressions", value: "1.96M" },
      { label: "Engaged", value: "382,964" },
      { label: "Mentor requests", value: "197" },
    ],
    poster: posters.easter2026Love,
  },
  {
    name: "Tesfa Christmas",
    hashtag: "#ደስታ_ለዓለም",
    meaning: "Joy to the world",
    when: "Christmas 2025",
    dates: "10 days at Christmas",
    description: "A ten-day Christmas campaign on Tesfa sharing the joy of Jesus' birth with people who are not yet looking for God.",
    stats: [
      { label: "Impressions", value: "2.8M" },
      { label: "Engaged", value: "215,398" },
      { label: "Messages to mentors", value: "1,864" },
    ],
    poster: posters.christmas2025Joy,
  },
  {
    name: "Ya Mesih",
    hashtag: "#እነሆ_ያመሲሕ",
    meaning: "Behold the Messiah",
    when: "Easter 2025",
    dates: "9–20 April, 12 days",
    description:
      "Twelve days of Easter content with Meskerem Getu and Christian influencers: our widest-reaching campaign yet.",
    stats: [
      { label: "Impressions", value: "6.2M" },
      { label: "Engaged", value: "507,968" },
      { label: "Mentor requests", value: "250" },
    ],
    poster: posters.easter2025Yamesih,
  },
  {
    name: "Campus Easter",
    hashtag: "#የተሰቀለው",
    meaning: "The one who was crucified",
    when: "Easter 2024",
    dates: "20 April – 5 May, 16 days",
    description: "Students from 15 campus fellowships shared the Easter story online for sixteen days, led by our campus Digital Strategy teams.",
    stats: [
      { label: "Impressions", value: "603K" },
      { label: "Campus fellowships", value: "15" },
      { label: "Mentor requests", value: "297" },
    ],
    poster: posters.campusEaster2024,
  },
  {
    name: "Campus Christmas",
    hashtag: "#ተስፋ_ተወለደ",
    meaning: "Hope is born",
    when: "Christmas 2024",
    dates: "10 days at Christmas",
    description: "Campus fellowships carried the Christmas message across their universities: hope is born.",
    stats: [
      { label: "Impressions", value: "309K" },
      { label: "Engaged", value: "54,476" },
      { label: "Mentor requests", value: "250" },
    ],
    poster: posters.campusChristmasHope,
  },
  {
    name: "Misikr Negn",
    hashtag: "#ምስክር_ነኝ",
    meaning: "I am a witness",
    when: "2023",
    dates: "7–16 June",
    description:
      "Run with Kale Hiwot Church's 52-day outreach and the Antsokia movement, it produced more decisions than any campaign before it.",
    stats: [
      { label: "Reach", value: "1M+" },
      { label: "Mentor requests", value: "1,700" },
      { label: "Indicated decisions", value: "480" },
    ],
    poster: posters.misikrNegn2023,
  },
];
