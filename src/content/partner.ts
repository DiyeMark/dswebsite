/**
 * Partner With Us — four segments. Each submission is routed to a team
 * (see src/app/api/partner/route.ts and .env.example).
 */

export type SegmentId = "ministry" | "church" | "gara" | "mentor";

export type Segment = {
  id: SegmentId;
  title: string;
  text: string;
  routedTo: string;
  responseTime: string;
  interestLabel: string;
  interests: string[];
};

export const partnerIntro = {
  quote: "If you want to go far, go together.",
  text:
    "Every campaign, training and tool in our story was built with someone: local churches, global ministries, creators and generous friends. Today our greatest need is people and partners who will help us walk with every person who reaches out, because demand for mentoring now outpaces the mentors we have.",
};

export const segments: Segment[] = [
  {
    id: "ministry",
    title: "Ministry & resource partners",
    text: "Help us strengthen the pathway from first click to mature faith. We seek partners in digital discipleship systems, content creation and distribution, technology (AI, platforms and tools), and campus and youth movements.",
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
    title: "Churches & denominations",
    text: "Equip your members for the digital age with our training packages, or run your church or denomination on Yotor, as 289 churches already do.",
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
    title: "Creators, technologists & Gara collaborations",
    text: "Bring your skills to the mission: sponsor programs, co-host GMIS meetups or #HACKADDIS, provide expertise, support the physical hub, or collaborate on innovation initiatives.",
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
    title: "Become a digital mentor",
    text: "Walk with people who reach out to us online. We train and support every mentor.",
    routedTo: "Mentoring & follow-up team",
    responseTime: "within 5 working days",
    interestLabel: "Languages you can mentor in",
    interests: ["Amharic", "Afaan Oromo", "English", "Tigrigna", "Other"],
  },
];
