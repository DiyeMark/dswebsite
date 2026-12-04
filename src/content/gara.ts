/**
 * Gara Innovation Hub — official copy provided by DS (2026). Use as written.
 * Source: "Gara Innovation Hub website" Google Doc.
 */

export const gara = {
  name: "Gara Innovation Hub",
  positioning: "A physical community hub for innovation, discipleship, and mission in the digital age.",
  intro:
    "Gara brings together developers, creators, professionals, students, churches, and mission organizations to build skills, relationships, ideas, and digital initiatives that advance the Great Commission.",
  offeringsIntro: "Through Gara, partners can sponsor, co-host, or collaborate through:",
  offerings: [
    {
      name: "Physical Hub & Coworking",
      text: "A space where Christian professionals, innovators, and digital missionaries can work, connect, and collaborate.",
    },
    {
      name: "GMIS Developer, Content Creator & Influencers Meetups",
      text: "Regular gatherings that connect developers, content creators, influencers, and digital professionals around faith, excellence, and mission.",
    },
    {
      name: "#HACKADDIS",
      text: "Innovation and hackathon experiences that bring people together to solve real problems using technology and creativity.",
    },
    {
      name: "Incubation & Training Programs",
      text: "Supporting emerging ideas, teams, and digital initiatives through training, mentorship, community, and resources.",
    },
  ],
  partnerTitle: "Partner with Gara",
  partnerText:
    "Gara provides practical opportunities for organizations, churches, companies, and individuals to invest in the next generation of digital leaders.",
  partnerOptions: [
    "Sponsor programs",
    "Co-host events",
    "Provide expertise",
    "Support the physical hub",
    "Collaborate on innovation initiatives",
  ],
} as const;

/**
 * Proof points for the Gara page, from the DS reports (2024–2026) as
 * gathered in the knowledge base. Cohort 3 of the Bootcamp met at Beza
 * International Church and partner centres, so the Bootcamp is presented as a
 * Gara programme, not as something that always happens in the building.
 */
export const garaFacts = {
  opened: "June 2024",
  city: "Addis Ababa",
  figures: [
    { value: "328", label: "Young people through three Missional Bootcamp cohorts, 2025–2026" },
    { value: "270+", label: "Developers, creators and influencers at GMIS meetups, 2025" },
    { value: "80", label: "Builders and 9 projects at #HACKADDIS 2025" },
    { value: "9.1/10", label: "Participant rating for the February 2026 Bootcamp" },
  ],
  quote: {
    text: "Whatever our skill is, there is always a way to preach the Gospel through that skill.",
    who: "Missional Bootcamp participant, 2026",
  },
} as const;
