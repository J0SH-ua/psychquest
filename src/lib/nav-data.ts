// Centralized navigation, dropdown submenus, admin sidebar, and footer links
// modeled on MyCode/js/datas.js and PsychQuest's Technical Specification.

export type NavSubItem = {
  name: string;
  link: string;
  text: string;
  badge?: string;
};

export type NavItem = {
  name: string;
  link: string;
  matchPrefixes?: string[];
  adminOnly?: boolean;
  submenu?: NavSubItem[];
};

export const AppNavItems: NavItem[] = [
  {
    name: "Dashboard",
    link: "/",
    matchPrefixes: ["/"],
  },
  {
    name: "Study Center",
    link: "/study",
    matchPrefixes: ["/study", "/search"],
    submenu: [
      {
        name: "Module Library",
        link: "/study",
        text: "Browse published psychology modules with subject & exam filters",
      },
      {
        name: "Sample Module Reader",
        link: "/study/intro-to-conditioning",
        text: "Full-page and card reading views with key-term glossary",
      },
      {
        name: "Search Content",
        link: "/search",
        text: "Find topics, sections, and bolded key terms across modules",
      },
    ],
  },
  {
    name: "Practice",
    link: "/practice",
    matchPrefixes: ["/practice"],
    submenu: [
      {
        name: "Practice Setup",
        link: "/practice",
        text: "Custom multiple choice, identification, and true/false drills",
      },
      {
        name: "Flashcards",
        link: "/practice/flashcards",
        text: "Leitner spaced-repetition review deck for due key terms",
      },
      {
        name: "Weak Spots",
        link: "/practice/weak-spots",
        text: "Targeted practice built from your most-missed concepts",
      },
    ],
  },
  {
    name: "Challenges",
    link: "/challenge",
    matchPrefixes: ["/challenge"],
    submenu: [
      {
        name: "Active Challenges",
        link: "/challenge",
        text: "Admin-defined timed sprints with server-side speed bonuses",
      },
      {
        name: "Leaderboard",
        link: "/challenge/leaderboard",
        text: "Compete on weekly and all-time psychology rankings",
      },
    ],
  },
  {
    name: "Account",
    link: "/account",
    matchPrefixes: ["/account", "/onboarding"],
    submenu: [
      {
        name: "Profile",
        link: "/account",
        text: "Manage display name, avatar, course, year level, and section",
      },
      {
        name: "Progress & History",
        link: "/account/progress",
        text: "Track reading completion, Leitner boxes, and quiz attempts",
      },
      {
        name: "Security",
        link: "/account/security",
        text: "Update username, change password, or delete account",
      },
    ],
  },
];

export const AdminSidebarItems = [
  {
    group: "Overview",
    items: [
      { name: "Overview", link: "/admin", description: "System counts & recent activity" },
    ],
  },
  {
    group: "Curriculum & Content",
    items: [
      { name: "Modules", link: "/admin/modules", description: "Status, subject, updated & editor" },
      { name: "New Module", link: "/admin/modules/new", description: "Start blank or Import from Word" },
      { name: "Labels", link: "/admin/labels", description: "Categories, subjects, and tags" },
      { name: "Challenges", link: "/admin/challenges", description: "Timed sprints & windows" },
    ],
  },
  {
    group: "Administration",
    items: [
      { name: "Users", link: "/admin/users", description: "Roles, activation & password resets" },
      { name: "Trash", link: "/admin/trash", description: "Soft-deleted modules & restore" },
      { name: "Settings", link: "/admin/settings", description: "Email domains, real names, retention" },
      { name: "Audit Log", link: "/admin/audit", description: "Security & administrative events" },
    ],
  },
];

export const AdminModuleSubRoutes = (moduleId: string) => [
  { name: "Editor", link: `/admin/modules/${moduleId}/edit` },
  { name: "Questions", link: `/admin/modules/${moduleId}/questions` },
  { name: "Flashcards", link: `/admin/modules/${moduleId}/flashcards` },
  { name: "Preview", link: `/admin/modules/${moduleId}/preview` },
  { name: "Missed Report", link: `/admin/modules/${moduleId}/report` },
];

export const FooterQuickLinks = [
  {
    nav: "Study & Explore",
    contents: [
      { navName: "Dashboard", link: "/" },
      { navName: "Study Center", link: "/study" },
      { navName: "Search Modules", link: "/search" },
      { navName: "Sample Reader", link: "/study/intro-to-conditioning" },
    ],
  },
  {
    nav: "Practice & Compete",
    contents: [
      { navName: "Practice Setup", link: "/practice" },
      { navName: "Leitner Flashcards", link: "/practice/flashcards" },
      { navName: "Weak Spots Quiz", link: "/practice/weak-spots" },
      { navName: "Timed Challenges", link: "/challenge" },
      { navName: "Leaderboard", link: "/challenge/leaderboard" },
    ],
  },
  {
    nav: "Student Account",
    contents: [
      { navName: "Profile", link: "/account" },
      { navName: "Study Progress", link: "/account/progress" },
      { navName: "Account Security", link: "/account/security" },
      { navName: "Onboarding", link: "/onboarding" },
      { navName: "Sign In", link: "/login" },
    ],
  },
  {
    nav: "Admin Console",
    contents: [
      { navName: "Admin Overview", link: "/admin" },
      { navName: "Manage Modules", link: "/admin/modules" },
      { navName: "Labels & Subjects", link: "/admin/labels" },
      { navName: "Manage Challenges", link: "/admin/challenges" },
      { navName: "Users & Settings", link: "/admin/users" },
    ],
  },
];
