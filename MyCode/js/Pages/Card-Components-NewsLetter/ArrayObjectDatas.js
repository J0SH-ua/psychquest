import * as img from "@/../imagedata.js";
import { router } from "@inertiajs/svelte";

export const Latest_Card = [
  {
    image: img.CCSEvents,
    title: "CCS Hackathon 2025",
    date: "November 16, 2025",
    badge: "Upcoming Event",
    size: "max-w-[25rem] min-h-[27rem]",
    description:
      "The College of Computer Studies (CCS) presents its annual Hackathon, a 24-hour coding challenge that sparks creativity, teamwork, and innovation as students develop tech solutions to real-world problems.",
    descriptionResize: "text-lg",
    shadow: "shadow-xl",
    route: "/newsletter/ccs-hackathon-2025",
  },
  {
    image: img.CCSFirstYearOrientation,
    title: "CCS FIRST YEAR ORIENTATION 2025",
    date: "September 6, 2025",
    badge: "Event",
    size: "max-w-[25rem] min-h-[27rem]",
    description:
      "CTRL + ALT + BEGIN: Unlocking Pathways in Computing and Innovation.",
    descriptionResize: "text-lg",
    shadow: "shadow-xl",
    changeButton: "bg-[#F06336]",
  },
  {
    image: img.CleanUpDrive,
    title: "CLEAN-UP DRIVE 2025",
    date: "August 15, 2025",
    badge: "News",
    size: "max-w-[25rem] min-h-[27rem]",
    description:
      "Let’s unite for a greener, cleaner environment. This Clean-Up Drive isn’t just about picking up trash—it’s about taking pride in our surroundings, setting an example, and making a lasting impact together. ",
    descriptionResize: "text-lg",
    shadow: "shadow-xl",
    changeButton: "bg-[#F06336]",
  },
];

export const Related_Articles_Card = [
  {
    image: img.CultureAndArtFestival,
    title: "CULTURE AND ARTS FESTIVAL 2025",
    date: "September 11, 2025",
    badge: "News",
    size: "max-w-[25rem] min-h-[27rem]",
    description:
      "On September 11, 2025, they officially introduced themselves as the college’s competitors and managed to stand out in the crowd.",
    descriptionResize: "text-lg",
    shadow: "shadow-xl",
    changeButton: "bg-[#F06336]",
  },
  {
    image: img.CCSFirstYearOrientation,
    title: "CCS FIRST YEAR ORIENTATION 2025",
    date: "September 6, 2025",
    badge: "Event",
    size: "max-w-[25rem] min-h-[27rem]",
    description:
      "CTRL + ALT + BEGIN: Unlocking Pathways in Computing and Innovation.",
    descriptionResize: "text-lg",
    shadow: "shadow-xl",
    changeButton: "bg-[#F06336]",
  },
  {
    image: img.CleanUpDrive,
    title: "CLEAN-UP DRIVE 2025",
    date: "August 15, 2025",
    badge: "Event",
    size: "max-w-[25rem] min-h-[27rem]",
    description:
      "Let’s unite for a greener, cleaner environment. This Clean-Up Drive isn’t just about picking up trash—it’s about taking pride in our surroundings, setting an example, and making a lasting impact together. ",
    descriptionResize: "text-lg",
    shadow: "shadow-xl",
    changeButton: "bg-[#F06336]",
  },
];

export const Category_Card = [
  {
    image: img.CssProgrammingChallenge,
    title: "CSS Programming Challenge",
    date: "September 29, 2025",
    badge: "News",
    description:
      "The LSPU-SPCC CCS Programming Challenge highlighted students’ coding and problem-solving skills as they prepared for the upcoming CodeChum National Programming Challenge.",
  },
  {
    image: img.CultureAndArtFestival,
    title: "CULTURE AND ARTS FESTIVAL 2025",
    date: "September 11, 2025",
    badge: "News",
    description:
      "On September 11, 2025, they officially introduced themselves as the college’s competitors and managed to stand out in the crowd.",
  },
  {
    image: img.TechnologyUpdate,
    title:
      'LSPU-SPCC CCS at Bakawan Data Analytics’ 1st Anniversary: "Technology Update"',
    date: "July 17, 2025",
    badge: "News",
    description:
      'The event, titled "Technology Update", featured updates and discussions on the latest trends in technology."',
  },
  {
    image: img.ParticipatedFDSAP,
    title:
      "The College of Computer Studies of LSPU-SPCC proudly participated in FDSAP @9",
    date: "August 14, 2025",
    badge: "News",
    description:
      "Tech Update 2025, held on August 14, 2025, with the theme 'Accelerating Digitalization, Advancing Inclusion.'",
  },
  {
    image: img.CCSEvents,
    title: "CCS Hackathon 2025",
    date: "November 15–16, 2025",
    badge: "Upcoming Event",
    description:
      "The College of Computer Studies (CCS) presents its annual Hackathon, a 24-hour coding challenge that sparks creativity, teamwork, and innovation as students develop tech solutions to real-world problems.",
  },
  {
    image: img.CCSFirstYearOrientation,
    title: "CCS FIRST YEAR ORIENTATION 2025",
    date: "September 6, 2025",
    badge: "Event",
    description:
      "CTRL + ALT + BEGIN: Unlocking Pathways in Computing and Innovation.",
  },
  {
    image: img.gawadParangal,
    title: "2nd GAWAD PARANGAL 2025",
    date: "August 4, 2025",
    badge: "Event",
    description:
      "We are thrilled and deeply honored to share the incredible recognition received by our organization and its dedicated members at the 2nd Gawad Parangal, which took place on August 4, 2025.",
  },
];

const defaultCardStyle = {
  size: "max-w-[24rem]",
  titleResize: "text-lg leading-[1.2] font-semibold",
  dateResize: "text-lg",
  padding: "pt-4 pb-3",
  shadow: "shadow-xl",
  changeButton: "bg-[#F06336]",
  descriptionResize: "",
  imgResize: "h-52",
};

export const Past_card = [
  {
    ...defaultCardStyle,
    image: img.TechnologyUpdate,
    title:
      'LSPU-SPCC CCS at Bakawan Data Analytics 1st Anniversary: "Technology Update"',
    date: "July 17, 2025",
    badge: "Event",
    description: " ",
  },
  {
    ...defaultCardStyle,
    image: img.CCSEvents,
    title: "CCS Programming Challenge",
    date: "September 29, 2025",
    badge: "News",
    description: " ",
  },
  {
    ...defaultCardStyle,
    image: img.CssProgrammingChallenge,
    title: "CCS Hackathon 2025",
    date: "November 16, 2025",
    badge: "News",
    description: " ",
  },
  {
    ...defaultCardStyle,
    image: img.picture1,
    title:
      'LSPU-SPCC CCS at Bakawan Data Analytics 1st Anniversary: "Technology Update"',
    date: "july 17, 2025",
    badge: "News",
    description: " ",
  },
  {
    ...defaultCardStyle,
    image: img.CultureAndArtFestival,
    title: "CULTURE AND ARTS FESTIVAL 2025: AMBASSADOR AND AMBASSADRESS",
    date: "September 11, 2025",
    badge: "News",
    description: " ",
  },
  {
    ...defaultCardStyle,
    image: img.CCSFirstYearOrientation,
    title: "CCS FIRST YEAR ORIENTATION 2025",
    date: "September 6, 2025",
    badge: "Event",
    description: " ",
  },
  {
    ...defaultCardStyle,
    image: img.gawadParangal,
    title: "2nd GAWAD PARANGAL 2025",
    date: "August 4, 2025",
    badge: "Event",
    description: " ",
  },
  {
    ...defaultCardStyle,
    image: img.CleanUpDrive,
    title: "CLEAN-UP DRIVE 2025",
    date: "August 15, 2025",
    badge: "News",
    description: " ",
  },
];

export const gallery_Card = [
  {
    image: img.galleryPic1,
  },
  {
    image: img.galleryPic2,
  },
  {
    image: img.galleryPic3,
  },
  {
    image: img.galleryPic3,
  },
  {
    image: img.galleryPic1,
  },
  {
    image: img.galleryPic2,
  },
];
