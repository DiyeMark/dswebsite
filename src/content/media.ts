/**
 * Photos, campaign posters and product screenshots from the DS reports (2022–2026).
 * Static imports give next/image the size and a blur placeholder automatically.
 * Metadata (including location) was stripped when the files were prepared.
 * TODO before launch: confirm DS media consent covers these event photos.
 * Not used on purpose: Jesus Film / TBN images (site is DS only), close-ups of
 * high-school students, photos that may show public figures, and photos of
 * individuals from Harar events.
 */
import type { StaticImageData } from "next/image";

import garaBootcamp2026 from "@/assets/images/photos/gara-bootcamp-2026.jpg";
import campusSummit2025 from "@/assets/images/photos/campus-summit-2025.jpg";
import campusSummit2026 from "@/assets/images/photos/campus-summit-2026.jpg";
import heroCampusSummit2026 from "@/assets/images/photos/hero-campus-summit-2026.jpg";
import heroSummitPrayer2025 from "@/assets/images/photos/hero-summit-prayer-2025.jpg";
import summitPrayer2025 from "@/assets/images/photos/summit-prayer-2025.jpg";
import bootcampClosing2026 from "@/assets/images/photos/bootcamp-closing-2026.jpg";
import bootcampOpening2025 from "@/assets/images/photos/bootcamp-opening-2025.jpg";
import hackaddis2025 from "@/assets/images/photos/hackaddis-2025.jpg";
import hackaddis2024 from "@/assets/images/photos/hackaddis-2024.jpg";
import gmis2025 from "@/assets/images/photos/gmis-2025.jpg";
import gmisPanel2025 from "@/assets/images/photos/gmis-panel-2025.jpg";
import garaSign from "@/assets/images/photos/gara-sign.jpg";
import garaOpening2024 from "@/assets/images/photos/gara-opening-2024.jpg";
import churchTraining from "@/assets/images/photos/church-training.jpg";
import trainingSession from "@/assets/images/photos/training-session.jpg";
import walkingCrowd from "@/assets/images/photos/walking-crowd.jpg";
import campusRetreat2023 from "@/assets/images/photos/campus-retreat-2023.jpg";
import bootcampFeb2026 from "@/assets/images/photos/bootcamp-feb-2026.jpg";
import bootcampFeb2026Group from "@/assets/images/photos/bootcamp-feb-2026-group.jpg";
import summitWorship2025 from "@/assets/images/photos/summit-worship-2025.jpg";
import regionalSummit2023 from "@/assets/images/photos/regional-summit-2023.jpg";
import campusTeam2024 from "@/assets/images/photos/campus-team-2024.jpg";
import contentHackathon2022 from "@/assets/images/photos/content-hackathon-2022.jpg";
import regionalSummit2022 from "@/assets/images/photos/regional-summit-2022.jpg";

import easter2026Love from "@/assets/images/campaigns/easter-2026-love.jpg";
import easter2026LoveSquare from "@/assets/images/campaigns/easter-2026-love-square.jpg";
import easter2026Risen from "@/assets/images/campaigns/easter-2026-risen.jpg";
import easter2026Finished from "@/assets/images/campaigns/easter-2026-finished.jpg";
import easter2025Yamesih from "@/assets/images/campaigns/easter-2025-yamesih.jpg";
import easter2025YamesihCross from "@/assets/images/campaigns/easter-2025-yamesih-cross.jpg";
import easter2025YamesihField from "@/assets/images/campaigns/easter-2025-yamesih-field.jpg";
import easter2025Crown from "@/assets/images/campaigns/easter-2025-crown.jpg";
import christmas2025Joy from "@/assets/images/campaigns/christmas-2025-joy.jpg";
import christmas2025Day8 from "@/assets/images/campaigns/christmas-2025-day8.jpg";
import christmasWord from "@/assets/images/campaigns/christmas-word-became-flesh.jpg";
import hopePsalm23 from "@/assets/images/campaigns/hope-psalm-23.jpg";
import christmas2025Light from "@/assets/images/campaigns/christmas-2025-light.jpg";
import campusChristmasHope from "@/assets/images/campaigns/campus-christmas-hope.jpg";
import campusChristmasSavior from "@/assets/images/campaigns/campus-christmas-savior.jpg";
import campusEaster2024 from "@/assets/images/campaigns/campus-easter-2024.jpg";
import misikrNegn2023 from "@/assets/images/campaigns/misikr-negn-2023.jpg";
import jesusLovesEveryoneDay19 from "@/assets/images/campaigns/jesus-loves-everyone-day19.jpg";
import campusEaster2024Day1 from "@/assets/images/campaigns/campus-easter-2024-day1.jpg";

import yotorSite from "@/assets/images/products/yotor-site.jpg";
import yotorApp from "@/assets/images/products/yotor-app.jpg";
import myfellow from "@/assets/images/products/myfellow.jpg";
import toolEasyGive from "@/assets/images/tools/easygive.jpg";
import toolEvents from "@/assets/images/tools/event-management.jpg";
import toolHulentenawi from "@/assets/images/tools/hulentenawi.jpg";
import toolMyFellow from "@/assets/images/tools/myfellow.jpg";
import toolTurumba from "@/assets/images/tools/turumba.jpg";
import toolYotor from "@/assets/images/tools/yotor.jpg";

export type Media = { src: StaticImageData; alt: string };

/** Homepage hero slideshow, in order. The first is preloaded. */
export const heroSlides = () => [
  photos.hero,
  { src: heroSummitPrayer2025, alt: photos.summitPrayer2025.alt },
  photos.garaBootcamp2026,
];

export const photos = {
  /** Larger copy for the full-width homepage hero. */
  hero: { src: heroCampusSummit2026, alt: "Campus leaders from 29 universities waving at the 2026 National Campus DS Leaders Summit" },
  garaBootcamp2026: { src: garaBootcamp2026, alt: "Gara Missional Bootcamp 2026 participants at Gara Innovation Hub" },
  campusSummit2025: { src: campusSummit2025, alt: "Campus Digital Strategy leaders at the 2025 national summit" },
  campusSummit2026: { src: campusSummit2026, alt: "110 campus leaders from 29 universities at the 2026 National Campus DS Leaders Summit" },
  summitPrayer2025: { src: summitPrayer2025, alt: "Students praying together at the 2025 leaders summit" },
  bootcampClosing2026: { src: bootcampClosing2026, alt: "Closing day of Gara Missional Bootcamp Cohort 3, 2026" },
  bootcampOpening2025: { src: bootcampOpening2025, alt: "Opening day of the first Gara Missional Bootcamp, 2025" },
  hackaddis2025: { src: hackaddis2025, alt: "Participants at #HACKADDIS 2025" },
  hackaddis2024: { src: hackaddis2024, alt: "Closing programme of #HACKADDIS 2024" },
  gmis2025: { src: gmis2025, alt: "Christian developers and creators at a Gara Missional Innovators Summit meetup" },
  gmisPanel2025: { src: gmisPanel2025, alt: "Panel discussion at the GMIS developers meetup, 2025" },
  garaSign: { src: garaSign, alt: "Gara Innovation Hub sign" },
  garaOpening2024: { src: garaOpening2024, alt: "Partners and staff gathered at Gara Innovation Hub" },
  churchTraining: { src: churchTraining, alt: "Young people after a Digital Strategy training at a local church" },
  trainingSession: { src: trainingSession, alt: "A Digital Purity and Digital Parenting training session" },
  walkingCrowd: { src: walkingCrowd, alt: "People walking across a sunlit square" },
  campusRetreat2023: { src: campusRetreat2023, alt: "Campus leaders at the 2023 National DS Campus Leaders Retreat" },
  bootcampFeb2026: { src: bootcampFeb2026, alt: "The February 2026 cohort of Gara Missional Bootcamp" },
  bootcampFeb2026Group: { src: bootcampFeb2026Group, alt: "Students and teachers of Gara Missional Bootcamp, February 2026" },
  summitWorship2025: { src: summitWorship2025, alt: "A student worshipping at the 2025 National Digital Strategy Leaders Summit" },
  regionalSummit2023: { src: regionalSummit2023, alt: "Campus leaders at the 2023 Northwest regional digital mission summit in Bahir Dar" },
  campusTeam2024: { src: campusTeam2024, alt: "A campus Digital Strategy team, 2024" },
  contentHackathon2022: { src: contentHackathon2022, alt: "Staff and associates at the 2022 content hackathon" },
  regionalSummit2022: { src: regionalSummit2022, alt: "Student leaders at the 2022 regional Digital Mission Summit" },
} satisfies Record<string, Media>;

export const posters = {
  christmasWord: { src: christmasWord, alt: "Tesfa Christmas poster: the Word became flesh, John 1:14, over the nativity" },
  hopePsalm23: { src: hopePsalm23, alt: "Tesfa poster: He restores my soul, Psalm 23, over a shepherd with sheep" },
  easter2026Love: { src: easter2026Love, alt: "Tesfa Easter 2026 poster: Love written in blood" },
  easter2026LoveSquare: { src: easter2026LoveSquare, alt: "Tesfa Easter 2026 poster: Love written in blood, in white Amharic lettering on an orange sun over a red crowd" },
  easter2026Risen: { src: easter2026Risen, alt: "Tesfa Easter 2026 poster: He is risen" },
  easter2026Finished: { src: easter2026Finished, alt: "Tesfa Easter 2026 poster: It is finished" },
  easter2025Yamesih: { src: easter2025Yamesih, alt: "Ya Mesih Easter 2025 campaign poster" },
  easter2025YamesihCross: { src: easter2025YamesihCross, alt: "Ya Mesih Easter 2025 campaign artwork: Jesus carrying the cross, crowned with thorns, beside the red Ya Mesih lettering" },
  // TODO: 497 px screenshot from the 2025 report; swap for the original photo when found
  easter2025YamesihField: { src: easter2025YamesihField, alt: "Ya Mesih Easter missional campaign: a woman in white with a colourful shawl standing in a golden field" },
  easter2025Crown: { src: easter2025Crown, alt: "Ya Mesih Easter 2025 poster with crown of thorns" },
  christmas2025Joy: { src: christmas2025Joy, alt: "Tesfa Christmas 2025 poster: Joy to the World" },
  christmas2025Day8: { src: christmas2025Day8, alt: "Tesfa Christmas poster, day 8: a child's hand held in Jesus' hand under the words Everlasting Father (Isaiah 9:6)" },
  christmas2025Light: { src: christmas2025Light, alt: "Tesfa Christmas 2025 campaign poster" },
  campusChristmasHope: { src: campusChristmasHope, alt: "Campus Christmas poster: Hope is born" },
  campusChristmasSavior: { src: campusChristmasSavior, alt: "Christmas poster: Mary and Joseph kneeling by the baby Jesus in the manger, under the words Saviour from sin (Matthew 1:21)" },
  campusEaster2024: { src: campusEaster2024, alt: "Campus Easter 2024 #16DaysChallenge poster: Sin defeated" },
  misikrNegn2023: { src: misikrNegn2023, alt: "Misikr Negn 2023 campaign poster: I am a witness" },
  jesusLovesEveryone: { src: jesusLovesEveryoneDay19, alt: "Jesus Loves Everyone campaign poster, day 19: a man on a hilltop at sunset under the words The Saviour who loves you" },
  campusEaster2024Day1: { src: campusEaster2024Day1, alt: "Campus Easter 2024 day one poster" },
} satisfies Record<string, Media>;

export const screens = {
  yotorSite: { src: yotorSite, alt: "Yotor website: church management system" },
  yotorApp: { src: yotorApp, alt: "Yotor dashboard for a church" },
  myfellow: { src: myfellow, alt: "MyFellow: find a Christian fellowship on your campus" },
} satisfies Record<string, Media>;

/** Product posters (4:5, made by the DS design team, Dec 2026): the tool cards and the homepage's Innovation pictures. */
export const toolPosters = {
  yotor: { src: toolYotor, alt: "Yotor poster: a church leader smiling at his phone, with the words \"A reliable church management system\" in Amharic" },
  myfellow: { src: toolMyFellow, alt: "MyFellow poster: a smiling student with a backpack and notebooks, asking in Amharic where you were placed" },
  turumba: { src: toolTurumba, alt: "Turumba poster: one platform to message, automate and engage, linking Messenger, SMS, Telegram, WhatsApp, Gmail and Trello" },
  events: { src: toolEvents, alt: "Event management system poster: a smiling audience at a conference" },
  hulentenawi: { src: toolHulentenawi, alt: "Hulentenawi poster: the app on a phone, to nurture your holistic personal growth with courses, discussion and quizzes; download now" },
  easygive: { src: toolEasyGive, alt: "EasyGive poster: a hand sowing seeds; every donation empowers a missionary to spread hope and transformation" },
} satisfies Record<string, Media>;
