import { photos, type Media } from "@/content/media";

/**
 * Programme pages under Our Work: Gara Missional Bootcamp, the Campus DS
 * Movement and the hackathons. Every figure, date and quote comes from the DS
 * reports (2022, 2023, 2024, 2025, January–June 2026, July–September 2026).
 * Text stays short: one line per card.
 */

export type Programme = {
  slug: "bootcamp" | "campus-movement" | "hackathons";
  /** Name in menus and links. */
  name: string;
  /** One line for menus. */
  blurb: string;
  meta: { title: string; description: string };
  hero: { eyebrow?: string; lines: [string, string]; intro: string; photo: Media; position?: string };
  figures: { value: string; label: string }[];
  /** Cohorts, summits or editions, oldest first. */
  editions: {
    eyebrow: string;
    title: string;
    items: { tag: string; title: string; when: string; figure: { value: string; label: string }; chips?: string[] }[];
  };
  /** Photo-led rows: how it works. */
  features: { eyebrow: string; title: string; items: { title: string; text: string; photo: Media; chips?: string[] }[] };
  /** Gold band of joined cards: participants' words or teams to know. */
  cards: { eyebrow: string; title: string; kind: "quotes" | "teams"; items: { text: string; who: string; title?: string }[] };
  cta: { title: string; primary: { label: string; href: string }; secondary?: { label: string; href: string } };
};

export const programmes: Programme[] = [
  {
    slug: "bootcamp",
    name: "Gara Missional Bootcamp",
    blurb: "Five weeks of skills and faith for young creatives",
    meta: {
      title: "Gara Missional Bootcamp",
      description: "Three cohorts and 328 young people trained in media, music and software, formed as digital missionaries.",
    },
    hero: {
      eyebrow: "Gara Missional Bootcamp",
      lines: ["Skills for the Kingdom.", "Formed in faith."],
      intro: "Five weeks of training, devotion and community for young digital missionaries.",
      photo: photos.bootcampClosing2026,
    },
    figures: [
      { value: "328", label: "Young people trained in three cohorts" },
      { value: "176", label: "In the July–August 2026 cohort" },
      { value: "50+", label: "Congregations that sent students in 2026" },
      { value: "9.1", label: "Rating out of 10 from the February 2026 cohort" },
    ],
    editions: {
      eyebrow: "Three cohorts",
      title: "Every cohort bigger than the last",
      items: [
        {
          tag: "Cohort 1",
          title: "Summer 2025",
          when: "July 14 – August 20, 2025",
          figure: { value: "76", label: "Young people, ages 17 to 25" },
          chips: ["Media", "Music", "Development"],
        },
        {
          tag: "Cohort 2",
          title: "February 2026",
          when: "31 days at Gara Innovation Hub",
          figure: { value: "76", label: "Students, with 24 teachers and coordinators" },
          chips: ["Mobile", "Full stack", "Video", "Graphics", "Music", "Photography"],
        },
        {
          tag: "Cohort 3",
          title: "Summer 2026",
          when: "July 6 – August 8, 2026, at Beza International Church",
          figure: { value: "176", label: "Young people, with 27 teachers and coordinators" },
          chips: ["Digital marketing", "Cinematography", "Graphic design", "Music", "Photography", "Software"],
        },
      ],
    },
    features: {
      eyebrow: "How it works",
      title: "Trained in a craft, formed in Christ",
      items: [
        {
          title: "Skills that serve the Church",
          text: "Project-based tracks in media, music and software. Every project answers a real ministry need.",
          photo: photos.garaBootcamp2026,
        },
        {
          title: "Formed, not just trained",
          text: "A 31-day journey through Proverbs, and Saturday sessions where every track meets.",
          photo: photos.bootcampFeb2026Group,
          chips: ["Digital evangelism", "Digital purity", "Personal growth", "Leadership"],
        },
        {
          title: "Shown, then sent",
          text: "Cohorts close with a showcase of their work, then return to serve their churches and campuses.",
          photo: photos.bootcampFeb2026,
        },
      ],
    },
    cards: {
      eyebrow: "In their words",
      title: "What students said",
      kind: "quotes",
      items: [
        { text: "Whatever our skill is, there is always a way to preach the Gospel through that skill.", who: "Full stack development, 2026" },
        { text: "Mastering a skillset alongside learning from God's word was awesome.", who: "Participant, 2025" },
        { text: "All the parts of the bootcamp have been truly valuable to me. Especially Saturday services were highly impactful.", who: "Music, 2026" },
      ],
    },
    cta: {
      title: "Send a student to the next cohort",
      primary: { label: "Partner with us", href: "/partner" },
      secondary: { label: "Gara Innovation Hub", href: "/gara-hub" },
    },
  },
  {
    slug: "campus-movement",
    name: "Campus DS Movement",
    blurb: "Student-led Digital Strategy teams on campuses",
    meta: {
      title: "Campus DS Movement",
      description: "29 student-led Digital Strategy teams on Ethiopian universities, national leaders summits and campus campaigns.",
    },
    hero: {
      lines: ["Make Jesus viral", "on my campus."],
      intro: "Campus Digital Strategy Movements",
      photo: photos.campusSummit2026,
    },
    figures: [
      { value: "29", label: "Active campus Digital Strategy teams" },
      { value: "110", label: "Leaders at the 2026 national summit" },
      { value: "309,391", label: "Reached by the students' Christmas 2025 campaign" },
      { value: "250", label: "Asked for a mentor through that campaign" },
    ],
    editions: {
      eyebrow: "Leaders summits",
      title: "Every year, the leaders gather",
      items: [
        {
          tag: "2022",
          title: "Regional summit",
          when: "Jimma, after Addis Ababa and Bahir Dar",
          figure: { value: "55+", label: "Student leaders from six universities" },
        },
        {
          tag: "2023",
          title: "Campus leaders retreat",
          when: "September 21–23, Debre Zeit",
          figure: { value: "68", label: "Leaders from 21 campuses" },
          chips: ["Podcasting", "Mentoring", "Design", "Photography"],
        },
        {
          tag: "2025",
          title: "Go Digital, Be Missional",
          when: "August 19–22, Gara Innovation Hub",
          figure: { value: "50+", label: "Leaders from 20+ universities" },
          chips: ["Media", "Content", "Design", "Development", "Podcasting", "Mentoring"],
        },
        {
          tag: "2026",
          title: "Make Jesus viral on my campus",
          when: "Three days in Addis Ababa",
          figure: { value: "110", label: "Leaders from 29 universities and a high school" },
          chips: ["Seven digital tracks"],
        },
      ],
    },
    features: {
      eyebrow: "How it works",
      title: "Students reaching students",
      items: [
        {
          title: "A team on every campus",
          text: "Teams meet weekly on campus, and monthly online with leaders from other universities.",
          photo: photos.campusTeam2024,
        },
        {
          title: "Campaigns, side by side",
          text: "Campuses run national campaigns together at Easter, New Year and Christmas.",
          photo: photos.regionalSummit2023,
          chips: ["The Crucified, Easter 2024", "Hope is born, Christmas 2024", "Joy to the World, Christmas 2025"],
        },
        {
          title: "Hackathons on campus",
          text: "In 2025, #HackHawassa and #HackAdama brought 140 students, professionals and church leaders together.",
          photo: photos.summitWorship2025,
        },
      ],
    },
    cards: {
      eyebrow: "Teams to know",
      title: "A few of the 29",
      kind: "teams",
      items: [
        { title: "Adama", who: "Adama Science and Technology University", text: "Over 100 members, the largest campus team." },
        { title: "Horeb", who: "Hawassa University", text: "Over 50 members who meet twice a week and run hackathons." },
        { title: "VLM", who: "Bahir Dar University", text: "Christmas campaigns with well-known Christian creators." },
        { title: "Arba Minch", who: "Arba Minch University", text: "Their own podcast, በመንገዴ, for students on campus." },
      ],
    },
    cta: {
      title: "Bring digital mission to your campus",
      primary: { label: "Get in touch", href: "/partner" },
      secondary: { label: "Hackathons", href: "/our-work/hackathons" },
    },
  },
  {
    slug: "hackathons",
    name: "Hackathons",
    blurb: "#HACKADDIS and campus hackathons",
    meta: {
      title: "Hackathons",
      description: "#HACKADDIS and campus hackathons where developers, filmmakers, musicians and designers build for the Gospel.",
    },
    hero: {
      eyebrow: "Hackathons",
      lines: ["Code, film and song", "for the Gospel."],
      intro: "Weekend hackathons where young creators build for the mission.",
      photo: photos.hackaddis2025,
    },
    figures: [
      { value: "80", label: "Builders at #HACKADDIS 2025" },
      { value: "9", label: "Projects presented in 2025" },
      { value: "140", label: "At the 2025 campus hackathons" },
      { value: "66+", label: "Cities in the global #Hack movement" },
    ],
    editions: {
      eyebrow: "Every edition",
      title: "What each weekend built",
      items: [
        {
          tag: "2022",
          title: "#HACKADDIS",
          when: "November 11–13, Addis Ababa",
          figure: { value: "50+", label: "Young professionals and students" },
          chips: ["48-hour hack"],
        },
        {
          tag: "2024",
          title: "#HACKADDIS",
          when: "October, Addis Ababa",
          figure: { value: "70+", label: "Developers, designers, storytellers, musicians" },
          chips: ["AI Bible commentary", "Prayer wall", "VR outreach", "Two films", "Two songs"],
        },
        {
          tag: "2025",
          title: "Go into the World",
          when: "October 31 – November 2, Gara Innovation Hub",
          figure: { value: "80", label: "Students and professionals" },
          chips: ["Wedaj AI Assistant", "Bizzle Bible Puzzle", "Three films", "Two songs"],
        },
        {
          tag: "2025",
          title: "On campus",
          when: "#HackHawassa and #HackAdama",
          figure: { value: "140", label: "Students, professionals and church leaders" },
          chips: ["Hawassa, 80", "Adama, 60"],
        },
      ],
    },
    features: {
      eyebrow: "How it works",
      title: "One weekend, real projects",
      items: [
        {
          title: "Every skill on one team",
          text: "Coders, filmmakers, musicians and designers build side by side for three days.",
          photo: photos.hackaddis2024,
        },
        {
          title: "Built for real needs",
          text: "Projects answer challenges that churches and ministries face, from AI tools to short films.",
          photo: photos.hackaddis2025,
        },
        {
          title: "Content hackathons too",
          text: "In 2022 our team wrote 95 pieces of gospel content in a single day.",
          photo: photos.contentHackathon2022,
        },
      ],
    },
    cards: {
      eyebrow: "In their words",
      title: "What builders said",
      kind: "quotes",
      items: [
        { text: "I particularly loved the devotion time with worship and God's Word. It was a refreshing and inspiring part of the experience.", who: "Israel, #HACKADDIS 2024" },
        { text: "It was a privilege to contribute to such a meaningful program and meet with professionals from various fields.", who: "Nathan, #HACKADDIS 2024" },
      ],
    },
    cta: {
      title: "Build with us at the next #HACKADDIS",
      primary: { label: "Partner with us", href: "/partner" },
      secondary: { label: "Gara Innovation Hub", href: "/gara-hub" },
    },
  },
];

export const programme = (slug: Programme["slug"]) => programmes.find((p) => p.slug === slug)!;
