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
    phone: "TODO", // TODO: office phone, e.g. "+251 11 000 0000"
    city: "Addis Ababa, Ethiopia",
    /** The office, shown in the footer. */
    office: {
      building: "Holy City Center Building, 7th Floor",
      unit: "Digital Strategy Office",
      org: "Great Commission Ministry Ethiopia",
      map: "https://maps.app.goo.gl/safwUc2JoKzgPGxV6",
    },
    /** Office phone numbers, shown in the footer (as dialled from abroad). */
    phones: ["+251910826027", "+251911241280"],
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

export type NavItem = { label: string; href: string; description?: string };
/** A top-level nav entry; `menu` turns it into a mega-menu dropdown. */
export type MainNavItem = NavItem & { menu?: "work" | "products" | "resources" };

export const mainNav: MainNavItem[] = [
  { label: "Home", href: "/" },
  { label: "Our Work", href: "/our-work", menu: "work" },
  { label: "Products", href: "/products", menu: "products" },
  { label: "Resources", href: "/resources", menu: "resources" },
  { label: "Impact", href: "/impact" },
  { label: "Gara Hub", href: "/gara-hub" },
  { label: "About", href: "/about" },
];

/** Columns of the Our Work mega menu: the three pillars and the programmes under each. */
export const workMenu: { title: string; items: NavItem[] }[] = [
  {
    title: "Content",
    items: [
      { label: "Seasonal campaigns", href: "/our-work#content", description: "Easter, New Year and Christmas outreach" },
      { label: "Case studies", href: "/impact#case-studies", description: "Campaigns built with the Church" },
    ],
  },
  {
    title: "Community",
    items: [
      { label: "Gara Missional Bootcamp", href: "/our-work/bootcamp", description: "Five weeks of skills and faith" },
      { label: "Campus DS Movement", href: "/our-work/campus-movement", description: "Student-led teams on 29 campuses" },
      { label: "Training for churches", href: "/for-churches#training", description: "Digital mission, purity and parenting" },
    ],
  },
  {
    title: "Innovation",
    items: [
      { label: "Hackathons", href: "/our-work/hackathons", description: "#HACKADDIS and campus hackathons" },
      { label: "Gara Innovation Hub", href: "/gara-hub", description: "Our hub for creators and builders" },
      { label: "Tools for churches", href: "/tools", description: "Yotor, MyFellow and more" },
    ],
  },
];

/** Columns of the Resources mega menu. */
export const resourcesMenu: { title: string; items: NavItem[] }[] = [
  {
    title: "Learn from our work",
    items: [
      { label: "Annual reports", href: "/impact#reports", description: "Our reports, year by year since 2022" },
      { label: "Case studies", href: "/impact#case-studies", description: "Campaigns built with the Church" },
      { label: "How we count", href: "/impact#how-we-count", description: "What our numbers mean" },
    ],
  },
  {
    title: "Find help",
    items: [
      { label: "Explore faith", href: "/resources#share", description: "Honest answers about God and life" },
      { label: "Talk to a mentor", href: "/resources#walk", description: "Free, private one-to-one support" },
      { label: "Grow in faith", href: "/resources#grow", description: "Podcasts and discipleship for believers" },
    ],
  },
  {
    title: "For churches",
    items: [
      { label: "Training for churches", href: "/for-churches#training", description: "Digital mission training packages" },
      { label: "Tools for churches", href: "/tools", description: "Yotor, MyFellow and more" },
    ],
  },
];

export const footerNav: { title: string; items: NavItem[] }[] = [
  {
    title: "Our work",
    items: [
      { label: "Content", href: "/our-work#content" },
      { label: "Community", href: "/our-work#community" },
      { label: "Innovation", href: "/our-work#innovation" },
      { label: "Products", href: "/products" },
      { label: "Platforms", href: "/platforms" },
      { label: "Tools", href: "/tools" },
      { label: "Partnerships", href: "/partnerships" },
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
];
