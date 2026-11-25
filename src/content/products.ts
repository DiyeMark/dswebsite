/**
 * DS platforms for the "Find help & resources" directory.
 * Status confirmed by DS (25 Nov 2026): all live except Liyu Chat.
 * Mukrab is intentionally left off. Links marked TODO are unknown.
 */

export type Product = {
  name: string;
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
        name: "HabeshaStudent",
        tagline: "Answers about God, in Amharic",
        description: "Honest answers to questions about who God is and how to know him. Ask a question and a real person replies.",
        language: "Amharic",
        href: "https://habeshastudent.com",
        status: "Live",
      },
      {
        name: "Everybarataa",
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
      {
        name: "Tesfa",
        tagline: "Hope on TikTok and Telegram",
        description: "Short videos and posts on TikTok, Facebook, Instagram and Telegram that point to true hope.",
        language: "Amharic",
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
        name: "Gemenaye",
        tagline: "Mentors for hard seasons",
        description: "Confidential support from trained mentors for people facing depression, addiction or other personal struggles.",
        language: "Amharic",
        status: "Live",
      },
      {
        name: "The Mentor Ministry (TMM)",
        tagline: "Anonymous one-to-one mentoring",
        description: "A safe, anonymous way to talk with a trained volunteer mentor and grow in your walk with Christ.",
        status: "Live",
      },
      {
        name: "Melhik Podcast",
        tagline: "Weekly podcast for young believers",
        description: "A weekly podcast helping young Christians grow spiritually, emotionally, physically and socially.",
        language: "Amharic",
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
        name: "Addishiwot",
        tagline: "Daily discipleship on Telegram",
        description: "Daily discipleship content on Telegram for new believers.",
        href: "https://addishiwot.dsethiopia.org",
        status: "Live",
      },
      {
        name: "Hulentenawi",
        tagline: "Learning app for youth",
        description: "A mobile learning app that helps young people grow holistically, with quizzes and courses. Built with Compassion International Ethiopia.",
        language: "Amharic, Afaan Oromo",
        status: "Live",
      },
      {
        name: "Liyu Chat",
        tagline: "Mentoring across every channel",
        description: "A multi-channel mentoring platform connecting online mentors and mentees.",
        status: "In development",
      },
    ],
  },
  {
    id: "equip",
    title: "For churches and fellowships",
    homeTitle: "Equip churches",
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
      {
        name: "Digital Evangelist",
        tagline: "AI guide to our platforms",
        description: "An AI assistant that helps people find their way around DS platforms such as MyFellow, events and Yotor.",
        status: "Live",
      },
      {
        name: "Turumba",
        tagline: "WhatsApp and Telegram journeys",
        description: "Drip campaigns and custom conversations on WhatsApp and Telegram.",
        status: "Live",
      },
    ],
  },
];
