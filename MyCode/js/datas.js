import * as img from "./imagedata.js";

export const Nav = [
  { name: "Home", link: "/home" },
  { name: "Newsletter", link: "/newsletter" },
  { name: "Resource Hub", link: "/resource-hub" },
  { name: "Freedom Wall", link: "/freedomwall" },
  { name: "Reports", link: "/reports" },

  {
    name: "Organizations",
    submenu: [
      {
        name: "OCTA",
        link: "/organizations/octa",
        text: "The official student council of CCS",
      },
      {
        name: "ALGO",
        link: "/organizations/algo",
        text: "The student organization for BSCS majors",
      },
      {
        name: "BSIT",
        link: "/organizations/bsit",
        text: "The student organization for BSIT majors",
      },
    ],
  },

  {
    name: "Committees",
    submenu: [
      {
        name: "ACADEMIC & RESEARCH",
        items: [
          {
            name: "Software Development",
            link: "/committees/software-development-and-applications",
            text: "Building software and digital solutions",
          },
          {
            name: "Research",
            link: "/committees/research",
            text: "Advancing innovation through research",
          },
          {
            name: "Training & Development",
            link: "/committees/training-and-development",
            text: "Enhancing skills through learning programs",
          },
          {
            name: "Specializations",
            link: "/committees/specializations",
            text: "Guiding students toward focused expertise",
          },
        ],
      },
      {
        name: "NON-ACADEMIC AFFAIRS",
        items: [
          {
            name: "Sports",
            link: "/committees/sports",
            text: "Promoting fitness, teamwork, and spirit",
          },
          {
            name: "Cultural Affairs",
            link: "/committees/cultural-affairs",
            text: "Celebrating creativity, arts, and heritage",
          },
          {
            name: "Community Engagements",
            link: "/committees/community-engagements",
            text: "Creating impact beyond the classroom",
          },
        ],
      },
      {
        name: "FINANCE & AUDIT",
        items: [
          {
            name: "Sponsorship & Partnership",
            link: "/committees/sponsorship-and-partnership",
            text: "Building support through collaboration",
          },
          {
            name: "Resource Generation",
            link: "/committees/resource-generation",
            text: "Sustaining projects through innovation",
          },
          {
            name: "Audit",
            link: "/committees/audit",
            text: "Upholding transparency and accountability",
          },
        ],
      },
      {
        name: "MEDIA & DOCUMENTATION",
        items: [
          {
            name: "Publications",
            link: "/committees/publications",
            text: "Informing and inspiring through media",
          },
          {
            name: "Video Productions",
            link: "/committees/video-productions",
            text: "Producing engaging and inspiring videos",
          },
          {
            name: "Archives & Records",
            link: "/committees/archives-and-records",
            text: "Documenting and protecting CCS history",
          },
          {
            name: "Photography",
            link: "/committees/photography",
            text: "Capturing and preserving student moments",
          },
          {
            name: "Graphic Design",
            link: "/committees/graphics-design",
            text: "Turning ideas into creative visuals",
          },
        ],
      },
    ],
  },

  {
    name: "About",
    submenu: [
      {
        name: "About Us",
        link: "/about",
        text: "Learn who we are and what we do",
        icon: img.aboutUs,
      },
      {
        name: "Contacts",
        link: "/about/contact",
        text: "Get in touch with OCTA easily",
        icon: img.contacts,
      },
      {
        name: "FAQs",
        link: "/about/faq",
        text: "Find quick answers to common questions",
        icon: img.faq,
      },
    ],
  },
];

export const quickLinks = [
  {
    nav: "Quick Links",
    contents: [
      {
        navName: "Home",
        link: "/home",
      },
      {
        navName: "Newsletter",
        link: "/newsletter",
      },
      {
        navName: "Resource Hub",
        link: "/resource-hub",
      },
      {
        navName: "Freedom Wall",
        link: "/freedomwall",
      },
      {
        navName: "Reports",
        link: "/reports",
      },
    ],
  },

  {
    nav: "Academic & Research",
    contents: [
      {
        navName: "Software Development",
        link: "/committees/software-development-and-applications",
      },
      {
        navName: "Research",
        link: "/committees/research",
      },
      {
        navName: "Training & Development",
        link: "/committees/training-and-development",
      },
      {
        navName: "Specializations",
        link: "/committees/specializations",
      },
    ],
  },

  {
    nav: "Finance & Audit",
    contents: [
      {
        navName: "Sponsorship & Partnership",
        link: "/committees/sponsorship-and-partnership",
      },
      {
        navName: "Resource Generation",
        link: "/committees/resource-generation",
      },
      {
        navName: "Audit",
        link: "/committees/audit",
      },
    ],
  },
  {
    nav: "About",
    contents: [
      {
        navName: "About Us",
        link: "/about",
      },
      {
        navName: "Contact",
        link: "/about/contact",
      },
      {
        navName: "FAQs",
        link: "/about/faq",
      },
    ],
  },
  {
    nav: "Organizations",
    contents: [
      {
        navName: "OCTA",
        link: "/organizations/octa",
      },
      {
        navName: "ALGO",
        link: "/organizations/algo",
      },
      {
        navName: "BSIT",
        link: "/organizations/bsit",
      },
    ],
  },
  {
    nav: "Non-Academic Affairs",
    contents: [
      {
        navName: "Sports",
        link: "/committees/sports",
      },
      {
        navName: "Cultural Affairs",
        link: "/committees/cultural-affairs",
      },
      {
        navName: "Community Engagements",
        link: "/committees/community-engagements",
      },
    ],
  },
  {
    nav: "Media & Documentation",
    contents: [
      {
        navName: "Publications",
        link: "/committees/publications",
      },
      {
        navName: "Video Production",
        link: "/committees/video-productions",
      },
      {
        navName: "Archives & Records",
        link: "/committees/archives-and-records",
      },
      {
        navName: "Photography",
        link: "/committees/photography",
      },
      {
        navName: "Graphic Design",
        link: "/committees/graphics-design",
      },
    ],
  },
];

export const org_numbers = [
  { text: "Active Officers", num: 40 },
  { text: "Sub-Organizations", num: 2 },
  { text: "Events/Year", num: 10 },
  { text: "Members", num: 792 },
];
export const FreedomExample = [
  { img: img.card1 },
  { img: img.card2 },
  { img: img.card3 },
];

export const NewsAndEvents = [
  {
    logo: img.orientation,
    tag: "Event",
    title: "CCS FIRST YEAR ORIENTATION 2025 FEST 2023",
    description:
      "CTRL + ALT + BEGIN: Unlocking Pathways in Computing and Innovation.",
    link: "https://web.facebook.com/CCSOCTA",
  },
  {
    logo: img.clean,
    tag: "Project",
    title: "CLEAN-UP DRIVE 2025",
    description:
      "Let’s unite for a greener, cleaner environment. This Clean-Up Drive isn’t just about picking up trash—it’s about taking pride in our surroundings, setting an example, and making a lasting impact together. ",
    link: "https://web.facebook.com/CCSOCTA",
  },
  {
    logo: img.gawad_parangal,
    tag: "Event",
    title: "STUDENT 2nd GAWAD PARANGAL 2025",
    description:
      "We are thrilled and deeply honored to share the incredible recognition received by our organization and its dedicated members at the 𝟮𝗻𝗱 𝗚𝗮𝘄𝗮𝗱 𝗣𝗮𝗿𝗮𝗻𝗴𝗮𝗹, which took place on 𝗔𝘂𝗴𝘂𝘀𝘁 𝟰, 𝟮𝟬𝟮𝟱.",
    link: "https://web.facebook.com/CCSOCTA",
  },
  {
    logo: img.fdsap,
    tag: "News",
    title:
      "The College of Computer Studies of LSPU-SPCC proudly participated in FDSAP @9",
    description:
      "The College of Computer Studies of LSPU-SPCC proudly participated in FDSAP @9",
    link: "https://web.facebook.com/CCSOCTA",
  },
  {
    logo: img.bakawan,
    tag: "News",
    title:
      'LSPU-SPCC CCS at Bakawan Data Analytics’ 1st Anniversary: "Technology Update"',
    description:
      'The event, titled "Technology Update", featured updates and discussions on the latest trends in technology.',
    link: "https://web.facebook.com/CCSOCTA",
  },
  {
    logo: img.cultureandarts,
    tag: "News",
    title: "CULTURE AND ARTS FESTIVAL 2025: AMBASSADOR AND AMBASSADRESS",
    description:
      "On September 11, 2025, they officially introduced themselves as the college’s competitors and managed to stand out in the crowd.",
    link: "https://web.facebook.com/CCSOCTA",
  },
];

// Resource Hub Steps
export const ResourceHub = [
  {
    image: img.document,
    title: "Read the Qualifications and Roles",
    description:
      "Before applying, review the descriptions of each Director or Committee Member role to ensure you meet the requirements and understand the responsibilities.",
  },
  {
    image: img.boxarrow,
    title: "Choose Your Application Type",
    description:
      "Decide whether you want to apply as a: Director - leadership position overseeing a specific committee. Committee Member -assists in planning, organizing, and executing activities under a committee.",
  },
  {
    image: img.downloadicon,
    title: "Download the Appropriate Form",
    description:
      "[Download Director Application Form][Download Committee Application Form]",
  },
  {
    image: img.fillout,
    title: "Fill Out the Form Properly",
    description:
      "Follow the format shown in the sample letter.Clearly state your name, student number, year level, program, contact details, and the committee or director position you are applying for. Make sure your statements are sincere, original, and complete.",
  },
  {
    image: img.clipboard,
    title: "Review Your Application",
    description:
      "Before submission: Double-check spelling and grammar. Ensure all sections are filled. Save and print the completed document. ",
  },
  {
    image: img.sendicon,
    title: "Submit Your Form",
    description:
      "Personally submit your completed form to the OCTA Office, located at the CCS Building. Submissions are accepted during office hours only.",
  },
  {
    image: img.clock,
    title: "Wait for Confirmation",
    description:
      "After submission, applicants will receive a confirmation or interview notice via email or text once the application has been reviewed by the OCTA Officers.",
  },
  {
    image: img.teamicon,
    title: "Attend the Interview",
    description:
      "Qualified applicants may be invited for a short interview to discuss their motivations and skills relevant to the position.",
  },
  {
    image: img.megaphone,
    title: "Announcement of Accepted Applicants",
    description:
      "Final results will be announced through official OCTA channels (bulletin board, email, or social media).",
  },
  {
    image: img.chat,
    title: "Contact Us",
    description:
      "If you have any questions or need help with your application, feel free to contact us: Visit: OCTA Office, Laguna State Polytechnic University – San Pablo City Email: ccs_spc@lspu.edu.ph",
  },
];

export const Vision = [
  {
    text: "To promote academic excellence, leadership, and innovation among students in the College of Computer Studies.",
    logo: img.vision1,
  },
  {
    text: "To foster unity, cooperation, and camaraderie among students pursuing degrees in Information Technology (IT) and Computer Science (CS).",
    logo: img.vision2,
  },
  {
    text: "To represent the interests and concerns of BSIT/BSCS students to the college administration and other relevant authorities.",
    logo: img.vision3,
  },
  {
    text: "To organize and support events, projects, and initiatives that contribute to the academic, cultural, and social development of OCTA members.",
    logo: img.vision4,
  },
];

export const orgChars = [
  {
    orgName: "ALGO",
    charImage: img.ch_Algo,
    link: "/organizations/algo",
  },
  {
    orgName: "BSIT",
    charImage: img.ch_Bsit,
    link: "/organizations/bsit",
  },
];

export const committeeChars = [
  {
    orgType: "Academic and Research",
    under: [
      {
        orgName: "Software Development",
        charImage: img.ch_Sda,
        link: "/committees/software-development-and-applications",
      },
      {
        orgName: "Research",
        charImage: img.ch_research,
        link: "/committees/research",
      },
      {
        orgName: "Training & Development",
        charImage: img.ch_td,
        link: "/committees/training-and-development",
      },
      {
        orgName: "Specializations",
        charImage: img.ch_specializations,
        link: "/committees/specializations",
      },
    ],
  },
  {
    orgType: "Non-Academic Affairs",
    under: [
      {
        orgName: "Sports ",
        charImage: img.ch_sports,
        link: "/committees/sports",
      },
      {
        orgName: "Cultural Affairs",
        charImage: img.ch_culturalaffairs,
        link: "/committees/cultural-affairs",
      },
      {
        orgName: "Community Engagement",
        charImage: img.ch_communityengagement,
        link: "/committees/community-engagements",
      },
    ],
  },
  {
    orgType: "Finance and Audit",
    under: [
      {
        orgName: "Sponsorship & Partnership",
        charImage: img.ch_sponsorshippartnership,
        link: "/committees/sponsorship-and-partnership",
      },
      {
        orgName: "Resource Generation",
        charImage: img.ch_resourcegeneration,
        link: "/committees/resource-generation",
      },
      {
        orgName: "Audit",
        charImage: img.ch_audit,
        link: "/committees/audit",
      },
    ],
  },
  {
    orgType: "Media and Documentation",
    under: [
      {
        orgName: "Publications",
        charImage: img.ch_publications,
        link: "/committees/publications",
      },
      {
        orgName: "Video Productions",
        charImage: img.ch_videoproductions,
        link: "/committees/video-productions",
      },
      {
        orgName: "Archives & Records",
        charImage: img.ch_archivesrecords,
        link: "/committees/archives-and-records",
      },
      {
        orgName: "Photography",
        charImage: img.ch_photography,
        link: "/committees/photography",
      },
      {
        orgName: "Graphic Design",
        charImage: img.ch_graphicdesign,
        link: "/committees/graphics-design",
      },
    ],
  },
];

export const Org = [
  {
    logo: img.ALGO,
    acronym: "ALGO",
    mean: "Association for Leadership, Governance, and Organization",
    text: "The team from Bachelor of Science in Computer Science is here to build a strong network for future developers. They focus on teamwork, leadership, and improving skills for success in the tech world.",
  },
  {
    logo: img.BSIT,
    acronym: "BSIT",
    mean: "BSIT Beyond Standard for Innovative Technology ",
    text: "This team from the Bachelor of Science in Information Technology is all about creating new ideas and solving real problems. They're focused on working on projects that make a difference and prepare students for future tech challenges.",
  },
];

export const teamOcta = [
  {
    position: "President",
    name: "Timothy Gaviño",
    profile: img.octa_pres || img.placeholder,
    email: "0322-1421@lspu.edu.ph",
  },
  {
    position: "Executive Secretary",
    name: "Jen Issa Mari Dimayacyac",
    profile: img.octa_execSec || img.placeholder,
    email: "0322-1417@lspu.edu.ph",
  },
  {
    position: "Vice President for Academics (BSCS)",
    name: "Jay Justine Comendador",
    profile: img.octa_vpAcad1 || img.placeholder,
    email: "0324-0590@lspu.edu.ph",
  },
  {
    position: "Vice President for Academics (BSIT)",
    name: "Ejay Nicole Del Rosario",
    profile: img.octa_vpAcad2 || img.placeholder,
    email: "0323-4131@lspu.edu.ph",
  },
  {
    position: "Vice President for Non-Academics",
    name: "Larra Jane Perminola",
    profile: img.octa_vpNonAcad || img.placeholder,
    email: "0322-1513@lspu.edu.ph",
  },
  {
    position: "Vice President for Finance",
    name: "Naomi Ginel Flores",
    profile: img.octa_vpFinance || img.placeholder,
    email: "0323-3706@lspu.edu.ph",
  },
  {
    position: "Vice President for Media and Documentation",
    name: "Jechris Cavite",
    profile: img.octa_vpMedia || img.placeholder,
    email: "0323-3602@lspu.edu.ph",
  },
  {
    position: "Director for Research",
    name: "Mary Joy Valdez",
    profile: img.octa_dirResearch || img.placeholder,
    email: "0322-1518@lspu.edu.ph",
  },
  {
    position: "Director for Software Development and Application",
    name: "John Marky Natividad",
    profile: img.octa_dirDev || img.placeholder,
    email: "0324-0591@lspu.edu.ph",
  },
  {
    position: "Director for Training and Development",
    name: "Prince Maynard Masilac",
    profile: img.octa_dirTraining || img.placeholder,
    email: "0322-1425@lspu.edu.ph",
  },
  {
    position: "Director for Specializations (SMP)",
    name: "Ariel Arvie Reyes",
    profile: img.octa_dirSpecSMP || img.placeholder,
    email: "0322-2226@lspu.edu.ph",
  },
  {
    position: "Director for Specializations (WMAD)",
    name: "Mary Jorine Tubiera",
    profile: img.octa_dirSpecWMAD || img.placeholder,
    email: "0322-2218@lspu.edu.ph",
  },
  {
    position: "Director for Specializations (IS)",
    name: "Andrew James Bactad",
    profile: img.octa_dirSpecIS || img.placeholder,
    email: "0322-1408@lspu.edu.ph",
  },
  {
    position: "Director for Specializations (GAV)",
    name: "Maiko Ardeza",
    profile: img.octa_dirSpecGAV || img.placeholder,
    email: "0322-1491@lspu.edu.ph",
  },
  {
    position: "Director for Income and Resource Generation",
    name: "John Oliver Valenzuela",
    profile: img.octa_dirIncome || img.placeholder,
    email: "0323-3631@lspu.edu.ph",
  },
  {
    position: "Director for Audit",
    name: "Stella Ann Mariz Montesines",
    profile: img.octa_dirAudit || img.placeholder,
    email: "0323-3489@lspu.edu.ph",
  },
  {
    position: "Director for Sports",
    name: "Rafaela Angelina Baltazar",
    profile: img.placeholder || img.placeholder,
    email: "0324-0559@lspu.edu.ph",
  },
  {
    position: "Director for Cultural Affairs",
    name: "Leilanie Alaine Cristobal",
    profile: img.placeholder || img.placeholder,
    email: "0325-1596@lspu.edu.ph",
  },
  {
    position: "Director for Community Engagement",
    name: "Paolo Almendra",
    profile: img.placeholder || img.placeholder,
    email: "0324-0554@lspu.edu.ph",
  },
  {
    position: "Director for Graphic Design",
    name: "Trixie May Pontiga",
    profile: img.octa_dirGraphics || img.placeholder,
    email: "0324-0508@lspu.edu.ph",
  },
  {
    position: "Director for Video Production",
    name: "Darwin Gacer",
    profile: img.octa_dirVideo || img.placeholder,
    email: "0322-1420@lspu.edu.ph",
  },
  {
    position: "Director for Photography",
    name: "Mark Angelo Aguila",
    profile: img.octa_dirPhoto || img.placeholder,
    email: "0323-3586@lspu.edu.ph",
  },
  {
    position: "Director for Document and Archives",
    name: "Jhondale Arandia",
    profile: img.octa_dirDocs || img.placeholder,
    email: "0322-1406@lspu.edu.ph",
  },
  {
    position: "Director for Publication",
    name: "Emierose Silvestre",
    profile: img.placeholder || img.placeholder,
    email: "0323-3551@lspu.edu.ph",
  },
  {
    position: "Director for Sponsorship and Partnership",
    name: "- Vacant -",
    profile: img.placeholder || img.placeholder,
    email: "",
  },
  {
    position: "Director for Specializations (NA)",
    name: "- Vacant -",
    profile: img.placeholder || img.placeholder,
    email: "",
  },
];

export const teamBsit = [
  {
    position: "President",
    name: "Ejay Nicole Del Rosario",
    profile: img.bsit_pres || img.placeholder,
    email: "0323-4131@lspu.edu.ph",
  },
  {
    position: "Vice President",
    name: "Lujelle Violante",
    profile: img.bsit_vp || img.placeholder,
    email: "0324-0488@lspu.edu.ph",
  },
  {
    position: "Secretary",
    name: "Zeus Jernyl Macatlang",
    profile: img.bsit_sec || img.placeholder,
    email: "0324-0538@lspu.edu.ph",
  },
  {
    position: "Treasurer",
    name: "Ethel Mae Tenia",
    profile: img.bsit_treas || img.placeholder,
    email: "0324-0534@lspu.edu.ph",
  },
  {
    position: "Auditor",
    name: "Wendy Urriquia",
    profile: img.bsit_auditor || img.placeholder,
    email: "0324-0489@lspu.edu.ph",
  },
  {
    position: "Business Manager",
    name: "Dirk Meynard Villapando",
    profile: img.bsit_bm || img.placeholder,
    email: "0324-0552@lspu.edu.ph",
  },
  {
    position: "Public Information Officer",
    name: "Tristan James Torres",
    profile: img.bsit_pio || img.placeholder,
    email: "0324-0544@lspu.edu.ph",
  },
  {
    position: "Committee Head",
    name: "Sam Arazo",
    profile: img.bsit_comHead || img.placeholder,
    email: "0324-0517@lspu.edu.ph",
  },
  {
    position: "4th Year Representative",
    name: "Jean Arves",
    profile: img.bsit_rep4 || img.placeholder,
    email: "none",
  },
  {
    position: "3rd Year Representative",
    name: "Natalie Carnezer",
    profile: img.bsit_rep3 || img.placeholder,
    email: "0323-4133@lspu.edu.ph",
  },
  {
    position: "2nd Year Representative",
    name: "Cyrus Taclan",
    profile: img.bsit_rep2 || img.placeholder,
    email: "0324-0528@lspu.edu.ph",
  },
  {
    position: "1st Year Representative",
    name: "Keziah Bless Lacap",
    profile: img.placeholder || img.placeholder,
    email: "0325-1225@lspu.edu.ph",
  },
];

export const teamAlgo = [
  {
    position: "President",
    name: "Jay Justine Comendador",
    profile: img.algo_pres || img.placeholder,
    email: "0324-0590@lspu.edu.ph",
  },
  {
    position: "Vice President",
    name: "Joshua Bartolome",
    profile: img.algo_vp || img.placeholder,
    email: "0324-0620@lspu.edu.ph",
  },
  {
    position: "Secretary",
    name: "Aehanz Kyle Titular",
    profile: img.algo_sec || img.placeholder,
    email: "0324-0587@lspu.edu.ph",
  },
  {
    position: "Treasurer",
    name: "Genlei Minimirito",
    profile: img.algo_treas || img.placeholder,
    email: "0324-0599@lspu.edu.ph",
  },
  {
    position: "Auditor",
    name: "Abby Crystal Nebreja",
    profile: img.algo_auditor || img.placeholder,
    email: "0324-0600@lspu.edu.ph",
  },
  {
    position: "Business Manager",
    name: "Nico Gabriel Domingo",
    profile: img.algo_bm || img.placeholder,
    email: "0324-0589@lspu.edu.ph",
  },
  {
    position: "Public Information Officer",
    name: "Timothy Rayjell Audije",
    profile: img.algo_pio || img.placeholder,
    email: "0324-0603@lspu.edu.ph",
  },
  {
    position: "3rd Year Representative",
    name: "Freesia Mae Masakayan",
    profile: img.placeholder || img.placeholder,
    email: "",
  },
  {
    position: "2nd Year Representative",
    name: "Alezer Sihagan Boyore",
    profile: img.algo_rep2 || img.placeholder,
    email: "0324-2227@lspu.edu.ph",
  },
  {
    position: "1st Year Representative",
    name: "- Vacant -",
    profile: img.placeholder || img.placeholder,
    email: "",
  },
  {
    position: "Committee Head",
    name: "- Vacant -",
    profile: img.placeholder || img.placeholder,
    email: "",
  },
];

export const orgCommittees = [
  {
    name: "ACADEMICS & RESEARCH",
    unders: [
      {
        name: "Software Development",
        teams: [
          {
            name: "LEADERS",
            subteam: [
              {
                position: "Director for Software Development and Application",
                name: "John Marky Natividad",
                profile: img.octa_dirDev,
              },
              {
                position: "Software Development Associate Director",
                name: "Patrick Joel Fernandez",
                profile: img.placeholder,
              },
              {
                position: "Design Team Leader",
                name: "Joko Ymmanuel Comia",
                profile: img.placeholder,
              },
              {
                position: "Frontend Team Leader",
                name: "Joshua Bartolome",
                profile: img.placeholder,
              },
              {
                position: "Backend Team Leader",
                name: "Carlos James Alanano",
                profile: img.placeholder,
              },
              {
                position: "Database Team Leader",
                name: "Timothy Rayjell Audije",
                profile: img.placeholder,
              },
              {
                position: "Mobile Dev Team Leader",
                name: "Genlei Minimirito",
                profile: img.placeholder,
              },
            ],
          },
          {
            name: "DESIGN",
            subteam: [
              {
                position: "Design Team Leader",
                name: "Joko Ymmanuel Comia",
                profile: img.placeholder,
              },
              {
                position: "Team Member",
                name: "Justine Rei Janolino",
                profile: img.placeholder,
              },
              {
                position: "Team Member",
                name: "Timothy Rayjell Audije",
                profile: img.placeholder,
              },
              {
                position: "Team Member",
                name: "Christian De Goma",
                profile: img.placeholder,
              },
            ],
          },
          {
            name: "FRONTEND",
            subteam: [
              {
                position: "Frontend Team Leader",
                name: "Joshua Bartolome",
                profile: img.placeholder,
              },
              {
                position: "Team Member",
                name: "Latrell Mirby Cruz",
                profile: img.placeholder,
              },
              {
                position: "Team Member",
                name: "John Christopher Pascual",
                profile: img.placeholder,
              },
              {
                position: "Team Member",
                name: "Abby Crystal Nebreja",
                profile: img.placeholder,
              },
              {
                position: "Team Member",
                name: "Mon Euwen Endrenal",
                profile: img.placeholder,
              },
            ],
          },

          {
            name: "BACKEND",
            subteam: [
              {
                position: "Backend Team Leader",
                name: "Carlos James Alanano",
                profile: img.placeholder,
              },
              {
                position: "Team Member",

                name: "Devin Lestat Balitaan",
                profile: img.placeholder,
              },
              {
                position: "Team Member",
                name: "Georgie Ricardo Bogñalbal",
                profile: img.placeholder,
              },
              {
                position: "Team Member",
                name: "Nathaniel Segovia",
                profile: img.placeholder,
              },
              {
                position: "Team Member",
                name: "Raymund Hernandez",
                profile: img.placeholder,
              },
              {
                position: "Team Member",
                name: "Gian Carlo Aquino",
                profile: img.placeholder,
              },
            ],
          },

          {
            name: "DATABASE",
            subteam: [
              {
                position: "Database Team Leader",
                name: "Timothy Rayjell Audije",
                profile: img.placeholder,
              },
              {
                position: "Team Member",

                name: "Mhartin Jhamal Tolentino",
                profile: img.placeholder,
              },
              {
                position: "Team Member",
                name: "Neil Patrick Pajandan",
                profile: img.placeholder,
              },
            ],
          },
          {
            name: "MOBILE DEVELOPMENT",
            subteam: [
              {
                position: "Mobile Dev Team Leader",
                name: "Genlei Minimirito",
                profile: img.placeholder,
              },
              {
                position: "Team Member",

                name: "Matthew Manalang",
                profile: img.placeholder,
              },
              {
                position: "Team Member",
                name: "John Nesty Bautista",
                profile: img.placeholder,
              },
              {
                position: "Team Member",

                name: "John Alex Alcazar",
                profile: img.placeholder,
              },
              {
                position: "Team Member",
                name: "Dan Rev Paco",
                profile: img.placeholder,
              },
              {
                position: "Team Member",
                name: "Liam Jan De Roxas",
                profile: img.placeholder,
              },
            ],
          },
        ],
      },
      {
        name: "Training & Development",
        teams: [
          {
            name: "Training & Development",
            subteam: [
              {
                position: "Director for Training and Development",
                name: "Prince Maynard Masilac",
                profile: img.octa_dirTraining,
              },
              {
                position: "Training and Development Committee Member",
                name: "Abby Crystal Nebreja",
                profile: img.placeholder,
              },
              {
                position: "Training and Development Committee Member",
                name: "Nico Gabriel Domingo",
                profile: img.placeholder,
              },
              {
                position: "Training and Development Committee Member",
                name: "Timothy Rayjell Audije",
                profile: img.placeholder,
              },
              {
                position: "Training and Development Committee Member",
                name: "Alezer Boyore",
                profile: img.placeholder,
              },
            ],
          },
        ],
      },
      {
        name: "Specializations",
        teams: [
          {
            name: "Specializations",
            subteam: [
              {
                position: "Director for Specializations Offered (SMP)",
                name: "Ariel Arvie Reyes",
                profile: img.placeholder,
              },
              {
                position: "Director for Specializations Offered (WMAD)",
                name: "Mary Jorine Tubiera",
                profile: img.placeholder,
              },
              {
                position: "Director for Specializations Offered (IS)",
                name: "Andrew James Bactad",
                profile: img.placeholder,
              },
              {
                position: "Director for Specializations Offered (GAV)",
                name: "Maiko Ardeza",
                profile: img.placeholder,
              },
            ],
          },
        ],
      },
      {
        name: "Research",
        teams: [
          {
            name: "Research",
            subteam: [
              {
                position: "Director for Research",
                name: "Mary Joy Valdez",
                profile: img.octa_dirResearch,
              },
            ],
          },
        ],
      },
    ],
  },

  {
    name: "NON-ACADEMIC AFFAIRS",
    unders: [
      {
        name: "Sports",
        teams: [
          {
            name: "Sports",
            subteam: [
              {
                position: "Director for Sports",
                name: "Rafaela Angelina Baltazar",
                profile: img.placeholder,
              },
              {
                position: "Sports Committee Member",
                name: "Rheyven Alcayde",
                profile: img.placeholder,
              },
              {
                position: "Sports Committee Member",
                name: "Kraine Asher Trinidad ",
                profile: img.placeholder,
              },
              {
                position: "Sports Committee Member",
                name: "Harvey Escoses",
                profile: img.placeholder,
              },
              {
                position: "Sports Committee Member",
                name: "Mark Kenrick Gesmundo",
                profile: img.placeholder,
              },
              {
                position: "Sports Committee Member",
                name: "Stephen Ulrich D. Carabio",
                profile: img.placeholder,
              },
            ],
          },
        ],
      },
      {
        name: "Cultural Affairs",
        teams: [
          {
            name: "Cultural Affairs",
            subteam: [
              {
                position: "Director for Cultural Affairs",
                name: "Leilanie Alaine Cristobal",
                profile: img.placeholder,
              },
            ],
          },
        ],
      },
      {
        name: "Community Engagements",
        teams: [
          {
            name: "Community Engagements",
            subteam: [
              {
                position: "Director for Community Engagement",
                name: "Paolo Almendra",
                profile: img.placeholder,
              },
            ],
          },
        ],
      },
    ],
  },
  {
    name: "FINANCE & AUDIT",
    unders: [
      {
        name: "Sponsorship & Partnership",
        teams: [
          {
            name: "Sponsorship & Partnership",
            subteam: [
              {
                position: "Director for Sponsorship and Partnership",
                name: "- Vacant -",
                profile: img.placeholder,
              },
            ],
          },
        ],
      },
      {
        name: "Resource Generation",
        teams: [
          {
            name: "Resource Generation",
            subteam: [
              {
                position: "Director for Income and Resource Generation",
                name: "John Oliver Valenzuela",
                profile: img.octa_dirIncome,
              },
            ],
          },
        ],
      },
      {
        name: "Audit",
        teams: [
          {
            name: "Audit",
            subteam: [
              {
                position: "Director for Audit",
                name: "Stella Ann Mariz Montesines",
                profile: img.octa_dirAudit,
              },
            ],
          },
        ],
      },
    ],
  },
  {
    name: "MEDIA & DOCUMENTATION",
    unders: [
      {
        name: "Publications",
        teams: [
          {
            name: "Publications",
            subteam: [
              {
                position: "Director for Publication",
                name: "Emierose Silvestre",
                profile: img.placeholder,
              },
              {
                position: "Publication Associate Director",
                name: "Leo Angello Visto",
                profile: img.placeholder,
              },
              {
                position: "Publication Committee Member",
                name: "Aehanz Kyle Titular",
                profile: img.placeholder,
              },
              {
                position: "Publication Committee Member",
                name: " Edrelle Molina",
                profile: img.placeholder,
              },
              {
                position: "Publication Committee Member",
                name: "Stephanie Angel Magdame",
                profile: img.placeholder,
              },
              {
                position: "Publication Committee Member",
                name: " Mariana Sofia Villaflor",
                profile: img.placeholder,
              },
              {
                position: "Publication Committee Member",
                name: " Jen Issa Mari Dimayacyac",
                profile: img.placeholder,
              },
              {
                position: "Publication Committee Member",
                name: "Shekynnah Zyrel Gesmundo",
                profile: img.placeholder,
              },
              {
                position: "Publication Committee Member",
                name: "Vian Cyruz Suarez",
                profile: img.placeholder,
              },
              {
                position: "Publication Committee Member",
                name: "Gean Daniel Dela Cruz",
                profile: img.placeholder,
              },
              {
                position: "Publication Committee Member",
                name: "Mary Grace Rosario",
                profile: img.placeholder,
              },
              {
                position: "Publication Committee Member",
                name: "Ezekiel Viray ",
                profile: img.placeholder,
              },
              {
                position: "Publication Committee Member",
                name: "Ralfh Justine Lindog",
                profile: img.placeholder,
              },
              {
                position: "Publication Committee Member",
                name: "Mariel Hope Balazuela",
                profile: img.placeholder,
              },
              {
                position: "Publication Committee Member",
                name: "Allen Lerado",
                profile: img.placeholder,
              },
              {
                position: "Publication Committee Member",
                name: "Erol Dwayne Dela Rosa",
                profile: img.placeholder,
              },
              {
                position: "Publication Committee Member",
                name: "James Bradley Caligayahan",
                profile: img.placeholder,
              },
              {
                position: "Publication Committee Member",
                name: "Melea Sophia Flores",
                profile: img.placeholder,
              },
            ],
          },
        ],
      },
      {
        name: "Video Productions",
        teams: [
          {
            name: "Video Productions",
            subteam: [
              {
                position: "Director for Video Production",
                name: "Darwin Gacer",
                profile: img.octa_dirVideo,
              },
              {
                position: "Video Production Committee Member",
                name: "Franzen Ehdrian Kirby Bermillo",
                profile: img.placeholder,
              },
              {
                position: "Video Production Committee Member",
                name: "Cyrus Taclan",
                profile: img.placeholder,
              },
              {
                position: "Video Production Committee Member",
                name: "Joshua Bartolome",
                profile: img.placeholder,
              },
              {
                position: "Video Production Committee Member",
                name: "Raven Robles",
                profile: img.placeholder,
              },
            ],
          },
        ],
      },
      {
        name: "Archives & Records",
        teams: [
          {
            name: "Archives & Records",
            subteam: [
              {
                position: "Director for Document and Archives",
                name: "Jhondale Arandia",
                profile: img.octa_dirDocs,
              },
            ],
          },
        ],
      },
      {
        name: "Photography",
        teams: [
          {
            name: "Photography",
            subteam: [
              {
                position: "Director for Photography",
                name: "Mark Angelo Aguila",
                profile: img.octa_dirPhoto,
              },
              {
                position: "Photography Committee Member",
                name: "Camille Banaag",
                profile: img.placeholder,
              },
              {
                position: "Photography Committee Member",
                name: "Ericka Clavel Veneracion",
                profile: img.placeholder,
              },
              {
                position: "Photography Committee Member",
                name: "Riana Monserat",
                profile: img.placeholder,
              },
            ],
          },
        ],
      },
      {
        name: "Graphic Design",
        teams: [
          {
            name: "Graphic Design",
            subteam: [
              {
                position: "Director for Graphic Design",
                name: "Trixie May Pontiga",
                profile: img.octa_dirGraphics,
              },
              {
                position: "Graphic Design Committee Member",
                name: "Nustin Kim Sta. Ana",
                profile: img.placeholder,
              },
              {
                position: "Graphic Design Committee Member",
                name: "Aisheeya Lizabhelle Cariaga",
                profile: img.placeholder,
              },
              {
                position: "Graphic Design Committee Member",
                name: "Danica Kim Bucad",
                profile: img.placeholder,
              },
              {
                position: "Graphic Design Committee Member",
                name: "John Nesty Bautista",
                profile: img.placeholder,
              },
            ],
          },
        ],
      },
    ],
  },
];

export const teamFaculty = [
  {
    position: "Associate Dean",
    name: "Ronnel A. Dela Cruz",
    profile: img.dean || img.placeholder,
    email: "ronnel.delacruz@lspu.edu.ph",
  },
  {
    position: "Program Coordinator (MIT/MSIT),Gender and Development Unit Head",
    name: "Marco Jr. N. Del Rosario",
    profile: img.mit_coordinator || img.placeholder,
    email: "macky.delrosario@lspu.edu.ph",
  },
  {
    position:
      "Program Coordinator, BS in Information Technology / OJT Coordinartor",
    name: "Joesua R. Manzanero",
    profile: img.bsit_coordinator || img.placeholder,
    email: "josesua.manzanero@lspu.edu.ph",
  },
  {
    position: "Program Coordinator (BSCS)",
    name: "Catherine A. Castillo",
    profile: img.bscs_coordinator || img.placeholder,
    email: "catherine.castillo@lspu.edu.ph",
  },
  {
    position: "College Secretary, Research Implementing Unit Head",
    name: "Criselda C. Encanto",
    profile: img.secretary || img.placeholder,
    email: "criselda.encanto@lspu.edu.ph",
  },
  {
    position: "Extension Implementing Unit Head, Alumni Coordinator (BSIT)",
    name: "Jennelyn E. Espinueva",
    profile: img.extension_head || img.placeholder,
    email: "jennelyn.espinueva@lspu.edu.ph",
  },
  {
    position: "Alumni Coordinator (MSIT/MIT), MIT Society Adviser",
    name: "Joanna E. De Torres",
    profile: img.mit_adviser || img.placeholder,
    email: "joanna.detorres@lspu.edu.ph",
  },
  {
    position: "IP-TBM Coordinator, ITSO Coordinator, BSIT Adiviser",
    name: "Reymar V. Manaloto",
    profile: img.ip_tbm || img.placeholder,
    email: "reymar.manaloto@lspu.edu.ph",
  },
  {
    position:
      "Alumni Coordinator (BSIT), Tree Planting Coordinator, UCCRC Member (BSIT)",
    name: "Winchell Ceazar R. Desamero",
    profile: img.bsit_alumni || img.placeholder,
    email: "winchell_ceazar.desamero@lspu.edu.ph",
  },
  {
    position:
      "OCTA Adviser, Alumni Coordinator (BSCS), UCCRC Member (BSCS), Information and Promotion Coordinator (CCIP)",
    name: "Al John A. Villareal",
    profile: img.octa_adviser || img.placeholder,
    email: "aljohn.villareal@lspu.edu.ph",
  },
  {
    position:
      "Alumni Coordinator (BSCS), Faculty In-Charge (CCS Computer Laboratories), ALGO Adviser",
    name: "Neirro C. Ilagan",
    profile: img.algo_adviser || img.placeholder,
    email: "neirro.ilagan@lspu.edu.ph",
  },
  {
    position: "BSIT Adviser, Faculty In-Charge (CCS Laboratory Rooms)",
    name: "John Ryan S. Ual",
    profile: img.bsit_adviser || img.placeholder,
    email: "johnryan.ual@lspu.edu.ph",
  },
  {
    position: "Teacher Advisor",
    name: "Dorothy Mei H. Cabuyao",
    profile: img.teacher_adviser || img.placeholder,
    email: "dorothymei.cabuyao@lspu.edu.ph",
  },
  {
    position: "ALGO Adviser",
    name: "Paul Jensen P. Lara",
    profile: img.algo_adviser2 || img.placeholder,
    email: "pauljensen.lara@lspu.edu.ph",
  },
  {
    position: "DRRM Coordinator",
    name: "Prince Ross O. Andres",
    profile: img.drrm || img.placeholder,
    email: "prince.andres@lspu.edu.ph",
  },
  {
    position: "Faculty Member",
    name: "Maria Concepcion R. Repalam",
    profile: img.faculty1 || img.placeholder,
    email: "ma.concepcion.repalam@lspu.edu.ph",
  },
  {
    position: "Faculty Member",
    name: "Liberlyn R. Dangue",
    profile: img.faculty3 || img.placeholder,
    email: "liberlyn.dangue@lspu.edu.ph",
  },
  {
    position: "Faculty Member",
    name: "Norris Alexis P. Amora",
    profile: img.faculty5 || img.placeholder,
    email: "norrisalexis.amora@lspu.edu.ph",
  },
  {
    position: "Faculty Member",
    name: "Marlon Boyet B. Dungo",
    profile: img.faculty6 || img.placeholder,
    email: "marlon.dungo@lspu.edu.ph",
  },
  {
    position: "Faculty Member",
    name: "Sarah B. Escote",
    profile: img.faculty7 || img.placeholder,
    email: "sarah.escote@lspu.edu.ph",
  },
  {
    position: "Faculty Member",
    name: "Kristine Ompangco",
    profile: img.faculty8 || img.placeholder,
    email: "kristine.ompangco@lspu.edu.ph",
  },
  {
    position: "Faculty Member",
    name: "Kristine Kaye Arida",
    profile: img.faculty9 || img.placeholder,
    email: "kristinekaye.arida@lspu.edu.ph",
  },
  {
    position: "Faculty Member",
    name: "Anthony J. Dorado",
    profile: img.faculty10 || img.placeholder,
    email: "anthony.dorado@lspu.edu.ph",
  },
  {
    position: "Faculty Member",
    name: "Mary Anne Viojan",
    profile: img.faculty11 || img.placeholder,
    email: "maryanne.viojan@lspu.edu.ph",
  },
];

export const sdaTeams = [
  {
    color: "#F4753A",
    pic: img.sda_Design,
    title: "Design Team",
    description:
      "We focus on creating intuitive, user-friendly, and visually appealing interfaces for applications",
  },
  {
    color: "#FC9E42",
    pic: img.sda_Frontend,
    title: "Frontend Team",
    description:
      "We build the interactive elements of applications that users directly see and engage with.",
  },
  {
    color: "#E24A32",
    pic: img.sda_Backend,
    title: "Backend Team",
    description:
      "We handle the server side logic, APIs, and system integration that power the application.",
  },
  {
    color: "#F4753A",
    pic: img.sda_Database,
    title: "Database Team",
    description:
      "We manage data storage, optimization, to ensure reliability and efficiency.",
  },
  {
    color: "#FC9E42",
    pic: img.sda_MobileDev,
    title: "Mobile Dev Team",
    description:
      "We develop and optimize applications for mobile platforms to deliver smooth user experiences.",
  },
];
