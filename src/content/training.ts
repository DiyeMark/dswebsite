/**
 * Training packages offered to churches, campuses and ministries.
 * Names as used in the 2023–2026 reports. ("Campus Mobilization" is not a package.)
 */

export type TrainingPackage = { name: string; audience: string; text: string };

export const trainingPackages: TrainingPackage[] = [
  {
    name: "Digital Mission",
    audience: "Church youth, leaders and media teams",
    text: "The why and how of sharing the gospel online: content, audiences, mentoring and tools such as GodTools and the Jesus Film app.",
  },
  {
    name: "Digital Purity",
    audience: "Teenagers, students and young adults",
    text: "Keeping spiritual and sexual integrity in a digital world. Our most requested training among churches, fellowships and schools.",
  },
  {
    name: "Digital Parenting",
    audience: "Parents and church leaders",
    text: "Helping parents guide children and teenagers through screens, social media and online risks.",
  },
  {
    name: "Digital Age",
    audience: "Congregations and leaders",
    text: "Understanding how technology shapes faith, relationships and culture today.",
  },
  {
    name: "Proper Use of AI",
    audience: "Leaders, students and professionals",
    text: "Using artificial intelligence wisely and well in life and ministry.",
  },
  {
    name: "Vision Casting & Skill Sharing",
    audience: "Campus fellowships and church teams",
    text: "Starting and growing a Digital Strategy team, with hands-on skill sessions.",
  },
  {
    name: "Content Strategy",
    audience: "Church media teams and creators",
    text: "Planning content for a defined audience and measuring what helps people take a next step.",
  },
  {
    name: "Biblical Counseling",
    audience: "Counsellors and mentors",
    text: "Preparing mentors and counsellors to walk with people who reach out for help.",
  },
  {
    name: "Yotor",
    audience: "Church administrators and leaders",
    text: "On-site or online training to run your church on Yotor.",
  },
];
