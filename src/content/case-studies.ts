/**
 * Flagship case studies. One template: challenge, partners, approach, results, next.
 * Safety rules (see docs/CONTENT-TODO.md): no convert identities, no
 * religious-background statistics, written consent for any story or photo,
 * partner approval before publishing. All reach figures are impressions.
 */

import type { Stat } from "./impact";
import { posters, screens, type Media } from "./media";

export type CaseStudy = {
  slug: string;
  title: string;
  /** The campaign's own name in Amharic, when it has one. */
  localName?: string;
  kicker: string;
  partners: string[];
  period: string;
  summary: string;
  challenge: string;
  approach: string[];
  results: Stat[];
  next?: string;
  /** Optional image — only images that truly belong to this story. */
  image?: Media;
  /** Internal: what still needs sign-off before launch. Not rendered. */
  todo?: string[];
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "full-gospel-church-city-outreach",
    title: "Jesus Loves Everyone",
    localName: "#ኢየሱስ ሰውን ሁሉ ይወዳል",
    kicker: "Partnership campaign · 2024",
    partners: ["Ethiopian Full Gospel Church"],
    period: "25 November – 14 December 2024",
    summary:
      "A city-wide digital outreach in Addis Ababa, run with youth from 216 local churches alongside an open-air crusade.",
    challenge:
      "The Ethiopian Full Gospel Church planned a city-wide outreach for Addis Ababa and its surrounding cities, from street evangelism to an open-air crusade. It asked DS to lead the digital side and reach people who would never attend an event.",
    approach: [
      "Gathered and trained youth from 216 local churches to create content, share it and talk with people through mentorship.",
      "Ran a 20-day campaign under the theme #ኢየሱስ ሰውን ሁሉ ይወዳል (\"Jesus loves us all\") on NextStep, Instagram, Facebook, Telegram and TikTok.",
      "Routed every request for help to trained counsellors and mentors.",
    ],
    results: [
      { value: "1,972,319", label: "Impressions" },
      { value: "544,466", label: "People responded" },
      { value: "4,364", label: "Counselling requests" },
      { value: "1,538", label: "Indicated decisions" },
    ],
    next: "The trained youth teams remain in their churches as digital mission teams.",
    todo: ["Partner approval and quote", "Number of youth trained"],
  },
  {
    slug: "hope-for-harar",
    title: "Hope for Harar",
    kicker: "Training and outreach · 2023–2025",
    partners: [
      "Kolfe Kale Hiwot Church",
      "Evangelical Church Fellowship of Harar",
      "GCME Harar office",
    ],
    period: "2023 – 2025",
    summary:
      "Three years of training local churches and young people in Harar and Dire Dawa, each year followed by a digital outreach they lead themselves.",
    challenge:
      "Harar is one of Ethiopia's most historic cities, where access to the gospel has long been limited. Local churches wanted to reach their own cities online but had few people trained to do it.",
    approach: [
      "2023: with Kolfe Kale Hiwot Church: 21 days of prayer and fasting, two days of training for 70+ young people and professionals in Harar and Dire Dawa, then a five-day campaign, #በማመንህ ብቻ (\"Just because you believe\").",
      "2024: Digital Strategy vision and leadership training for 111 high-school, campus and fellowship leaders from Harar, Dire Dawa, Haramaya and nearby towns.",
      "2025: with the Evangelical Church Fellowship of Harar: training for about 2,015 youth, parents, church leaders and counsellors in Digital Mission, Biblical Counseling, Digital Purity, Digital Parenting and Content Strategy, followed by a 10-day digital outreach across participating churches. The Jesus Film in the Harari language was launched during the initiative.",
      "Creators trained in Harar went on to help lead the nationwide New Year campaign #እንደገና (\"Renewal\") in Amharic, Afaan Oromo, Harari and Tigrigna.",
    ],
    results: [
      { value: "2,000+", label: "People trained in 2025" },
      { value: "333,390", label: "Impressions in the 2023 campaign" },
      { value: "1,143", label: "Mentorship requests in 2023" },
      { value: "8.3M", label: "Impressions in the 2025 New Year follow-on campaign" },
    ],
    next: "Local churches now run digital outreach in their own cities, with DS support.",
    todo: [
      "Ask the Evangelical Church Fellowship of Harar whether it wants to be named",
      "Never publish religious-background figures or anything that could identify a new believer",
    ],
  },
  {
    slug: "misikr-negn",
    title: "Misikr Negn",
    localName: "#ምስክር ነኝ",
    kicker: "Partnership campaign · 2023",
    partners: ["Kale Hiwot Church", "Antsokia movement", "Christian social media influencers"],
    period: "June 2023",
    summary:
      "Two outreach movements joined forces with DS for one shared digital campaign, launched at a Gospel and Media day for influencers.",
    challenge:
      "Kale Hiwot Church planned an outreach to reach one million people in and around Addis Ababa, a quarter of them online. At the same time the Antsokia movement asked to reach 500,000 people through influencers.",
    approach: [
      "Trained youth and adult members of both movements in digital mission.",
      "Merged both efforts into one campaign, \"Misikr Negn\" (ምስክር ነኝ, \"I am a witness\"), with influencers on YouTube, Facebook, Telegram and TikTok.",
      "Created graphics, videos, TikTok challenges and clear invitations to respond.",
    ],
    results: [
      { value: "1M+", label: "Impressions" },
      { value: "41,000", label: "Interactions" },
      { value: "1,700", label: "Mentorship requests" },
      { value: "480", label: "Indicated decisions" },
    ],
    image: posters.misikrNegn2023,
    todo: ["Confirm campaign dates (report gives both 52 days and 7–16 June)"],
  },
  {
    slug: "ya-mesih",
    title: "Ya Mesih: worship, streets and screens",
    kicker: "Artist partnership · 2024–2025",
    partners: ["Meskerem Getu, gospel singer", "Social media influencers"],
    period: "Christmas 2024 · Easter 2025",
    summary:
      "Two campaigns with a well-known Ethiopian gospel singer that joined outdoor worship and street evangelism with a focused digital outreach.",
    challenge:
      "Holiday seasons fill feeds with celebration but rarely with its meaning. The Ya Mesih (\"The Messiah\") campaigns set out to turn that attention towards Jesus, online and on the street.",
    approach: [
      "Christmas 2024: a 10-day campaign with street evangelism, blood donation, film screenings and outdoor worship concerts, carried online.",
      "Easter 2025: a 12-day campaign (9–20 April), #እነሆ_ያመሲሕ, with influencers, street evangelism and prison ministry; each day focused on one theme of the crucifixion and resurrection.",
    ],
    results: [
      { value: "6.2M", label: "Impressions at Easter 2025" },
      { value: "507,968", label: "Interactions at Easter 2025" },
      { value: "900", label: "Counselling and mentorship requests across both campaigns" },
      { value: "320,288", label: "Impressions at Christmas 2024" },
    ],
    image: posters.easter2025Yamesih,
    todo: ["Artist's consent for name and image"],
  },
  {
    slug: "yotor",
    title: "Yotor: from beta to 289 churches",
    kicker: "Church technology · 2023–2026",
    partners: ["churches and denominations across Ethiopia"],
    period: "2023 – 2026",
    summary:
      "A church management system built by DS so pastors and leaders can care for their people, not their spreadsheets.",
    challenge:
      "Most Ethiopian churches manage members, teams, giving and communication with paper and scattered tools, which makes pastoral care and reporting hard.",
    approach: [
      "Built Yotor for web and mobile: members, teams, messaging by Telegram, WhatsApp and SMS, finance, HR, assets and dashboards.",
      "Launched it to more than 300 church leaders and partners, then added a Denomination Module for church networks.",
      "Introduced it to 18 leaders from Mulu Wongel, Mekane Yesus and Gelila Revival churches in Bishoftu; several churches signed MoUs and three started using it straight away.",
    ],
    results: [
      { value: "289", label: "Churches using Yotor" },
      { value: "876", label: "Leaders, pastors and staff on the system" },
      { value: "20,000", label: "SMS messages sent to church members" },
    ],
    next: "Churches can join the pre-trial at yotor.church.",
    image: screens.yotorApp,
    todo: ["A church testimonial"],
  },
];

export function getCaseStudy(slug: string) {
  return caseStudies.find((c) => c.slug === slug);
}
