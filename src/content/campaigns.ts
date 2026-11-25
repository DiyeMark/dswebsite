/**
 * Seasonal campaigns for the homepage gallery. Reach figures are impressions
 * (confirmed by DS). One poster per campaign.
 */
import { posters, type Media } from "./media";

export type Campaign = {
  name: string;
  hashtag: string;
  meaning: string;
  when: string;
  stat: string;
  statLabel: string;
  poster: Media;
};

export const campaigns: Campaign[] = [
  {
    name: "Tesfa Easter",
    hashtag: "#በደም_የተጻፈ_ፍቅር",
    meaning: "Love written in blood",
    when: "Easter 2026",
    stat: "1.96M",
    statLabel: "impressions",
    poster: posters.easter2026Love,
  },
  {
    name: "Tesfa Christmas",
    hashtag: "#ደስታ_ለዓለም",
    meaning: "Joy to the world",
    when: "Christmas 2025",
    stat: "2.8M",
    statLabel: "impressions",
    poster: posters.christmas2025Joy,
  },
  {
    name: "Ya Mesih",
    hashtag: "#እነሆ_ያመሲሕ",
    meaning: "Behold the Messiah",
    when: "Easter 2025",
    stat: "6.2M",
    statLabel: "impressions",
    poster: posters.easter2025Yamesih,
  },
  {
    name: "Campus Easter",
    hashtag: "#16DaysChallenge",
    meaning: "Student-led, 15 campus fellowships",
    when: "Easter 2024",
    stat: "603K",
    statLabel: "impressions",
    poster: posters.campusEaster2024,
  },
  {
    name: "Campus Christmas",
    hashtag: "#ተስፋ_ተወለደ",
    meaning: "Hope is born",
    when: "Christmas 2024",
    stat: "309K",
    statLabel: "impressions",
    poster: posters.campusChristmasHope,
  },
  {
    name: "Misikr Negn",
    hashtag: "#ምስክር_ነኝ",
    meaning: "I am a witness",
    when: "2023",
    stat: "480",
    statLabel: "indicated decisions",
    poster: posters.misikrNegn2023,
  },
];
