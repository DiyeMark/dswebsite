/**
 * DS platforms, shown on /products (all) and /resources (the seeker groups).
 * Status confirmed by DS (25 Nov 2026). Grouping confirmed by DS (2 Dec 2026):
 * Gemenaye shares the gospel, Turumba walks with people, Melhik helps believers
 * grow; Liyu Chat is not listed.
 * Mukrab is intentionally left off. Links marked TODO are unknown.
 */

export type Product = {
  name: string;
  /** Name in Ethiopic script, shown beside the English name. */
  localName?: string;
  /** Four-to-six words for the homepage tiles. */
  tagline: string;
  description: string;
  language?: string;
  href?: string; // undefined = link still to confirm (TODO)
  status: "Live" | "In development";
};

export type ProductGroup = { id: string; title: string; homeTitle: string; intro: string; items: Product[] };

export const productGroups: ProductGroup[] = [
  {
    id: "share",
    title: "Explore faith",
    homeTitle: "Share the gospel",
    intro: "For anyone with questions about God, life and hope.",
    items: [
      {
        name: "Tesfa",
        tagline: "Hope on TikTok and Telegram",
        description: "Short videos and posts on TikTok, Facebook, Instagram and Telegram that point to true hope.",
        language: "Amharic",
        href: "https://t.me/tesfa_gcme", // Telegram channel
        status: "Live",
      },
      {
        name: "Gemenaye",
        localName: "ገመናዬ",
        tagline: "Real stories for hard seasons",
        description: "Confidential support from trained mentors for people facing depression, addiction or other personal struggles.",
        language: "Amharic",
        status: "Live",
      },
      {
        name: "HabeshaStudent",
        tagline: "Answers about God, in Amharic",
        description: "Honest answers to questions about who God is and how to know him. Ask a question and a real person replies.",
        language: "Amharic",
        href: "https://habeshastudent.com",
        status: "Live",
      },
      {
        name: "EveryBarataa",
        tagline: "Answers about God, in Afaan Oromo",
        description: "The same seeker content for Afaan Oromo speakers.",
        language: "Afaan Oromo",
        href: "https://everybarataa.com",
        status: "Live",
      },
      {
        name: "EveryStudent",
        tagline: "Answers about God, in English",
        description: "The same seeker content in English.",
        language: "English",
        href: "https://everystudent.com",
        status: "Live",
      },
    ],
  },
  {
    id: "walk",
    title: "Get support",
    homeTitle: "Walk with people",
    intro: "If you are going through a hard time, you don't have to face it alone.",
    items: [
      {
        name: "The Mentor Ministry (TMM)",
        tagline: "One-to-one mentoring",
        description: "A safe, anonymous way to talk with a trained volunteer mentor and grow in your walk with Christ.",
        status: "Live",
      },
      {
        name: "Turumba",
        tagline: "WhatsApp and Telegram journeys",
        description: "Drip campaigns and custom conversations on WhatsApp and Telegram.",
        href: "https://www.turumba.net",
        status: "Live",
      },
    ],
  },
  {
    id: "grow",
    title: "Grow in faith",
    homeTitle: "Help believers grow",
    intro: "Daily discipleship and learning for new and growing believers.",
    items: [
      {
        name: "Melhik Podcast",
        localName: "መልህቅ",
        tagline: "Weekly podcast for young believers",
        description: "A weekly podcast helping young Christians grow spiritually, emotionally, physically and socially.",
        language: "Amharic",
        href: "https://t.me/melhikpodcast", // Telegram channel
        status: "Live",
      },
      {
        name: "Addis Hiwot",
        tagline: "Discipleship for new believers",
        description: "A discipleship site that helps new believers take their first steps with Jesus.",
        language: "Amharic",
        href: "https://addishiwot.net",
        status: "Live",
      },
      {
        name: "Hulentenawi",
        tagline: "Learning app for youth",
        description: "A mobile learning app that helps young people grow holistically, with quizzes and courses. Built with Compassion International Ethiopia.",
        language: "Amharic, Afaan Oromo",
        status: "Live",
      },
    ],
  },
  {
    id: "equip",
    title: "For churches, ministries and campuses",
    homeTitle: "Tools",
    intro: "Tools that help leaders serve their people.",
    items: [
      {
        name: "Yotor",
        tagline: "Church management system",
        description: "Church management for members, teams, messaging, finance and reporting. Web, Android and iOS.",
        href: "https://yotor.church",
        status: "Live",
      },
      {
        name: "MyFellow",
        tagline: "Campus fellowship websites",
        description: "Campus fellowship websites in minutes, plus a fellowship management app.",
        href: "https://myfellow.et",
        status: "Live",
      },
      {
        name: "Event management",
        tagline: "Registration and event tools",
        description: "Registration, room allocation, SMS, certificates and custom forms for church and ministry events.",
        status: "Live",
      },
      {
        name: "EasyGive",
        tagline: "Gospel-centred giving platform",
        description: "Give to missionaries and ministry projects through trusted local payment systems.",
        status: "Live",
      },
      {
        name: "AI Persona",
        tagline: "AI conversations for ministry",
        description: "Custom AI personas that help ministries share content and respond to people across channels.",
        status: "Live",
      },
    ],
  },
];


/** Anchor id for a product on /products, e.g. "the-mentor-ministry". */
export function productSlug(p: Pick<Product, "name">) {
  return p.name
    .replace(/\s*\(.*?\)\s*/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

/** Where a product links inside this site: its spot on the Products page. */
export function productPath(p: Pick<Product, "name">) {
  return `/products#${productSlug(p)}`;
}
