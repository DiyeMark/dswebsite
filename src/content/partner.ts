/**
 * Partner With Us — four segments. Each submission is routed to a team
 * (see src/app/api/partner/route.ts and .env.example).
 */

export type SegmentId = "ministry" | "church" | "gara" | "mentor";

export type Segment = {
  id: SegmentId;
  title: string;
  /** One short line, used on the homepage cards. */
  text: string;
  /** Who this way is for. */
  forWho: string;
  /** What you would do together. */
  what: string;
  routedTo: string;
  responseTime: string;
  interestLabel: string;
  interests: string[];
};

export const partnerIntro = {
  verse: "The harvest is plentiful but the workers are few.",
  reference: "Matthew 9:37–38",
  text: "Choose how you would like to help. We will reply within a week.",
};

export const segments: Segment[] = [
  {
    id: "ministry",
    title: "Ministry partners",
    text: "Strengthen the path from first click to mature faith.",
    forWho: "Mission organisations, funders and resource partners",
    what: "Work with us on content, discipleship tools, technology or funding.",
    routedTo: "DS Leadership",
    responseTime: "within 5 working days",
    interestLabel: "Area of interest",
    interests: [
      "Digital discipleship systems",
      "Content creation and distribution",
      "Technology (AI, platforms, tools)",
      "Campus and youth movements",
      "Funding or resources",
    ],
  },
  {
    id: "church",
    title: "Churches",
    text: "Train your members and run your church on Yotor.",
    forWho: "Pastors, church leaders and denominations",
    what: "Bring our trainings to your members, or run your church on Yotor.",
    routedTo: "Training & Mobilization",
    responseTime: "within 3 working days",
    interestLabel: "What would help your church?",
    interests: [
      "Digital Mission training",
      "Digital Purity training",
      "Digital Parenting training",
      "Proper Use of AI training",
      "Start a church Digital Strategy team",
      "Yotor demo",
    ],
  },
  {
    id: "gara",
    title: "Creators & technologists",
    text: "Bring your skills to Gara Innovation Hub.",
    forWho: "Developers, designers, creators and professionals",
    what: "Join Gara events and programmes, or share what you know.",
    routedTo: "Gara Innovation Hub",
    responseTime: "within 5 working days",
    interestLabel: "How would you like to take part?",
    interests: [
      "Sponsor a program",
      "Co-host an event",
      "Provide expertise or mentor interns",
      "Support the physical hub",
      "Collaborate on an innovation initiative",
    ],
  },
  {
    id: "mentor",
    title: "Digital mentors",
    text: "Walk with people who reach out online. We train you.",
    forWho: "Believers who love to listen and pray with people",
    what: "Answer people who reach out to us online. We train and support you.",
    routedTo: "Mentoring & follow-up team",
    responseTime: "within 5 working days",
    interestLabel: "Languages you can mentor in",
    interests: ["Amharic", "Afaan Oromo", "English", "Tigrigna", "Other"],
  },
];
