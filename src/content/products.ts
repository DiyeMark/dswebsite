/**
 * DS platforms for the "Find help & resources" directory.
 * Status confirmed by DS (25 Nov 2026): all live except Liyu Chat.
 * Mukrab is intentionally left off. Links marked TODO are unknown.
 */

export type Product = {
  name: string;
  description: string;
  language?: string;
  href?: string; // undefined = link still to confirm (TODO)
  status: "Live" | "In development";
};

export type ProductGroup = { title: string; intro: string; items: Product[] };

export const productGroups: ProductGroup[] = [
  {
    title: "Explore faith",
    intro: "For anyone with questions about God, life and hope.",
    items: [
      {
        name: "HabeshaStudent",
        description: "Honest answers to questions about who God is and how to know him. Ask a question and a real person replies.",
        language: "Amharic",
        href: "https://habeshastudent.com",
        status: "Live",
      },
      {
        name: "Everybarataa",
        description: "The same seeker content for Afaan Oromo speakers.",
        language: "Afaan Oromo",
        href: "https://everybarataa.com",
        status: "Live",
      },
      {
        name: "EveryStudent",
        description: "The same seeker content in English.",
        language: "English",
        href: "https://everystudent.com",
        status: "Live",
      },
      {
        name: "Tesfa",
        description: "Short videos and posts on TikTok, Facebook, Instagram and Telegram that point to true hope.",
        language: "Amharic",
        status: "Live",
      },
    ],
  },
  {
    title: "Get support",
    intro: "If you are going through a hard time, you don't have to face it alone.",
    items: [
      {
        name: "Gemenaye",
        description: "Confidential support from trained mentors for people facing depression, addiction or other personal struggles.",
        language: "Amharic",
        status: "Live",
      },
      {
        name: "The Mentor Ministry (TMM)",
        description: "A safe, anonymous way to talk with a trained volunteer mentor and grow in your walk with Christ.",
        status: "Live",
      },
      {
        name: "Melhik Podcast",
        description: "A weekly podcast helping young Christians grow spiritually, emotionally, physically and socially.",
        language: "Amharic",
        status: "Live",
      },
    ],
  },
  {
    title: "Grow in faith",
    intro: "Daily discipleship and learning for new and growing believers.",
    items: [
      {
        name: "Addishiwot",
        description: "Daily discipleship content on Telegram for new believers.",
        href: "https://addishiwot.dsethiopia.org",
        status: "Live",
      },
      {
        name: "Hulentenawi",
        description: "A mobile learning app that helps young people grow holistically, with quizzes and courses. Built with Compassion International Ethiopia.",
        language: "Amharic, Afaan Oromo",
        status: "Live",
      },
      {
        name: "Liyu Chat",
        description: "A multi-channel mentoring platform connecting online mentors and mentees.",
        status: "In development",
      },
    ],
  },
  {
    title: "For churches and fellowships",
    intro: "Tools that help leaders serve their people.",
    items: [
      {
        name: "Yotor",
        description: "Church management for members, teams, messaging, finance and reporting. Web, Android and iOS.",
        href: "https://yotor.church",
        status: "Live",
      },
      {
        name: "MyFellow",
        description: "Campus fellowship websites in minutes, plus a fellowship management app.",
        href: "https://myfellow.et",
        status: "Live",
      },
      {
        name: "Event management",
        description: "Registration, room allocation, SMS, certificates and custom forms for church and ministry events.",
        status: "Live",
      },
      {
        name: "Turumba",
        description: "Drip campaigns and custom conversations on WhatsApp and Telegram.",
        status: "Live",
      },
    ],
  },
];
