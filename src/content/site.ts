/**
 * Site-wide settings and navigation.
 * Source of truth: DS annual reports 2022–2025, 2026 half-year and Q3 reports,
 * the DS 2030 / Vision 2031 deck, and decisions confirmed by DS (25 Nov 2026).
 * Items marked TODO need a real value from the DS team before launch.
 */

export const site = {
  name: "Digital Strategies Ethiopia",
  shortName: "DS Ethiopia",
  parent: "Great Commission Ministry Ethiopia",
  parentShort: "GCME",
  url: "https://dsethiopia.org",
  tagline: "Saturating Ethiopia. Inspiring Africa.",
  purpose: "We help fulfill the Great Commission through digital strategies.",
  description:
    "Digital Strategies, a department of Great Commission Ministry Ethiopia, helps churches and partners make disciples for Christ through digital content, community and innovation.",
  contact: {
    email: "TODO@dsethiopia.org", // TODO: shared partnerships inbox
    city: "Addis Ababa, Ethiopia",
  },
  links: {
    gcme: "https://gcmethiopia.org",
    yotor: "https://yotor.church",
    bootcamp: "https://bootcamp.dsethiopia.org",
    hackaddis: "https://hackaddis.dsethiopia.org",
    easyGive: "#", // TODO: EasyGive giving link (local)
    giveInternational: "#", // TODO: international giving route
    telegram: "#", // TODO: DS Telegram channel
  },
} as const;

export type NavItem = { label: string; href: string };

export const mainNav: NavItem[] = [
  { label: "Our Work", href: "/our-work" },
  { label: "Impact", href: "/impact" },
  { label: "For Churches", href: "/for-churches" },
  { label: "Gara Hub", href: "/gara-hub" },
  { label: "About", href: "/about" },
];

export const utilityNav: NavItem[] = [
  { label: "Find help & resources", href: "/resources" },
  { label: "Give", href: "/give" },
];

export const footerNav: { title: string; items: NavItem[] }[] = [
  {
    title: "Our work",
    items: [
      { label: "Content", href: "/our-work#content" },
      { label: "Community", href: "/our-work#community" },
      { label: "Innovation", href: "/our-work#innovation" },
      { label: "Case studies", href: "/impact#case-studies" },
    ],
  },
  {
    title: "Get involved",
    items: [
      { label: "Partner with us", href: "/partner" },
      { label: "For churches", href: "/for-churches" },
      { label: "Gara Innovation Hub", href: "/gara-hub" },
      { label: "Give", href: "/give" },
    ],
  },
  {
    title: "About",
    items: [
      { label: "Who we are", href: "/about" },
      { label: "How we count", href: "/impact#how-we-count" },
      { label: "Find help & resources", href: "/resources" },
    ],
  },
];
