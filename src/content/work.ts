/**
 * What DS does, organised by the three strategic pillars of the
 * DS 2030 / Vision 2031 framework: Content, Community, Innovation.
 */

export type Pillar = {
  id: "content" | "community" | "innovation";
  name: string;
  /** Plain-language headline for the homepage (no jargon). */
  plainTitle: string;
  summary: string;
  objective: string;
  highlights: { title: string; text: string }[];
};

export const pillars: Pillar[] = [
  {
    id: "content",
    name: "Content",
    plainTitle: "We share the gospel online",
    summary: "Mobile-first gospel content and mentoring that meets people where they are.",
    objective:
      "Clear, contextualised, mobile-first gospel content that wins, builds and sends the next generation into multiplying discipleship.",
    highlights: [
      {
        title: "Seasonal campaigns",
        text: "Focused 5–20 day outreaches around Easter, Ethiopian New Year and Christmas on TikTok, Telegram, Facebook, Instagram and YouTube — often with churches, artists and student teams.",
      },
      {
        title: "Always-on channels",
        text: "Tesfa, HabeshaStudent, Everybarataa and EveryStudent help seekers explore who God is in Amharic, Afaan Oromo and English.",
      },
      {
        title: "Mentoring and follow-up",
        text: "Gemenaye and The Mentor Ministry connect people facing personal struggles with trained mentors; Addishiwot delivers daily discipleship on Telegram.",
      },
    ],
  },
  {
    id: "community",
    name: "Community",
    plainTitle: "We grow movements of disciple-makers",
    summary: "A multiplying movement of students, churches and professionals.",
    objective:
      "A multiplying movement of students, churches, professionals and leaders who create content, drive innovation and mobilise digital disciple-makers across Ethiopia and Africa.",
    highlights: [
      {
        title: "Campus Digital Strategy teams",
        text: "Student-led DS teams across Ethiopian universities run their own campaigns, podcasts and hackathons; the 2026 leaders summit gathered 110 leaders from 29 universities.",
      },
      {
        title: "Training for churches",
        text: "Digital Mission, Digital Purity, Digital Parenting and more — delivered in churches, campuses and online.",
      },
      {
        title: "Gara Innovation Hub",
        text: "Our physical community hub in Addis Ababa for developers, creators, influencers and digital missionaries.",
      },
    ],
  },
  {
    id: "innovation",
    name: "Innovation",
    plainTitle: "We build tools for the Church",
    summary: "Missional, secure and scalable technology for the Church.",
    objective:
      "Missional, secure and scalable technologies that accelerate disciple-making locally and across Africa.",
    highlights: [
      {
        title: "Yotor church management",
        text: "Members, teams, messaging, finance and reporting in one place — now used by 289 churches.",
      },
      {
        title: "Tools for ministry",
        text: "MyFellow for campus fellowships, an event management system, EasyGive for giving, and AI tools such as AI Persona and the Digital Evangelist assistant.",
      },
      {
        title: "#HACKADDIS and bootcamps",
        text: "Hackathons and missional bootcamps where young builders create real tools for churches and ministries.",
      },
    ],
  },
];

/** Homepage audience cards — each with its own action. */
export const audiences = [
  {
    title: "Ministry & resource partners",
    text: "Strengthen the pathway from first click to mature faith.",
    cta: "Partner with us",
    href: "/partner#ministry",
  },
  {
    title: "Churches & denominations",
    text: "Equip your members for the digital age and run your church on Yotor.",
    cta: "Equip your church",
    href: "/for-churches",
  },
  {
    title: "Creators & technologists",
    text: "Bring your skills to the mission through Gara Innovation Hub.",
    cta: "Build with us",
    href: "/gara-hub",
  },
  {
    title: "Digital mentors",
    text: "Walk with people who reach out to us online.",
    cta: "Become a mentor",
    href: "/partner#mentor",
  },
] as const;

/** The reports' pathway (2025): Exposure → Engagement → Decision → Follow-up. */
export const pathway = [
  { step: "Exposure", text: "Gospel content reaches people on the platforms they already use." },
  { step: "Engagement", text: "People respond, ask questions and start a conversation." },
  { step: "Decision", text: "Some tell us they have decided to follow Jesus." },
  { step: "Follow-up", text: "A mentor, daily discipleship and a local church help them grow." },
];
