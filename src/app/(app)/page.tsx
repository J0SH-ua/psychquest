import { Suspense } from "react";
import Link from "next/link";
import { LeaderboardTable } from "@/components/leaderboard/LeaderboardTable";
import {
  HeroCrestMedallion,
  MasteryGearsIllustration,
  StudyHeroIllustration,
} from "@/components/module/DashboardIllustrations";
import { ModuleCard } from "@/components/module/ModuleCard";
import { ProgressRing } from "@/components/module/ProgressRing";
import { Badge } from "@/components/ui/Badge";
import { loadDashboardData } from "@/lib/data/dashboard";

function formatQuestionType(qt: string) {
  switch (qt) {
    case "multiple_choice":
      return "Multiple Choice";
    case "identification":
      return "Identification";
    case "true_false":
      return "True / False";
    default:
      return qt;
  }
}

async function DashboardContent() {
  const data = await loadDashboardData();

  const primaryReading = data.continueReading[0] ?? null;
  const primaryHref = primaryReading
    ? primaryReading.last_section_id
      ? `/study/${primaryReading.slug}?s=${primaryReading.last_section_id}`
      : `/study/${primaryReading.slug}`
    : "/study";

  // Compute overall reading completion percentage across available modules
  const overallProgress =
    data.libraryModules.length > 0
      ? Math.round(
          data.libraryModules.reduce(
            (acc, m) => acc + (m.progress?.percent ?? 0),
            0,
          ) / data.libraryModules.length,
        )
      : data.continueReading.length > 0
        ? Math.round(
            data.continueReading.reduce((acc, m) => acc + m.percent, 0) /
              data.continueReading.length,
          )
        : 0;

  const directoryItems = [
    {
      num: "01",
      title: "Continue Reading",
      meta: `${data.continueReading.length} active`,
      href: "#section-reading",
      active: true,
    },
    {
      num: "02",
      title: "Flashcards & Practice",
      meta: `${data.dueFlashcards} due today`,
      href: "#section-practice",
      active: false,
    },
    {
      num: "03",
      title: "Timed Challenges",
      meta: `${data.challenges.length} live`,
      href: "#section-challenges",
      active: false,
    },
    {
      num: "04",
      title: "Weekly Standing",
      meta: data.weeklyRank ? `Rank #${data.weeklyRank.rank}` : "Unranked",
      href: "#section-leaderboard",
      active: false,
    },
    {
      num: "05",
      title: "Module Library",
      meta: `${data.libraryModules.length} modules`,
      href: "#section-library",
      active: false,
    },
  ];

  return (
    <div className="pb-16">
      {/* Dark Moss Hero Header Banner (modeled directly on 4.webp) */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#0F2E12] via-[#1C491B] to-[#4b6043] pb-24 pt-9 sm:pt-12 text-white">
        {/* Faceted botanical geometry overlays */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage:
              "radial-gradient(circle at 80% 35%, rgba(169,199,139,0.22) 0%, transparent 45%), linear-gradient(128deg, rgba(15,46,18,0.65) 0%, rgba(36,90,31,0.25) 52%, rgba(151,169,124,0.2) 100%)",
          }}
        />
        <svg
          aria-hidden="true"
          viewBox="0 0 600 260"
          className="pointer-events-none absolute right-0 top-0 h-full w-auto opacity-15"
          fill="none"
        >
          <path d="M220 0L420 260H600V0H220Z" fill="#A9C78B" />
          <path d="M360 0L160 260H340L520 0H360Z" fill="#6E9A47" />
        </svg>

        <div className="relative mx-auto flex max-w-7xl flex-col justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            {/* Breadcrumb trail matching 4.webp */}
            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold tracking-wide text-[#A9C78B]">
              <span>College of Arts &amp; Sciences</span>
              <span aria-hidden="true">›</span>
              <span>{data.profile.course || "BS Psychology"}</span>
              <span aria-hidden="true">›</span>
              <span className="text-[#DCEBCA]">Student Dashboard</span>
              {data.isPreviewMode && (
                <span className="ml-1 rounded-full border border-[#95bb72]/50 bg-[#0F2E12]/60 px-2.5 py-0.5 text-[10px] uppercase tracking-wider text-[#CFE1B9]">
                  Preview Data
                </span>
              )}
            </div>

            <h1 className="mt-3 font-serif text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl lg:text-[2.6rem]">
              Welcome back, {data.profile.display_name}:
            </h1>
            <p className="mt-1.5 text-base sm:text-xl font-normal text-[#DCEBCA]/90">
              {data.profile.course || "Psychology Department"}
              {data.profile.year_level ? ` · Year ${data.profile.year_level}` : ""}
              {data.profile.section ? ` · Section ${data.profile.section}` : ""} — Academic Study Dashboard
            </p>
          </div>

          <div className="self-start sm:self-center shrink-0">
            <HeroCrestMedallion />
          </div>
        </div>
      </section>

      {/* Overlapping Elevated Main Card Sheet (matching 4.webp) */}
      <div className="relative z-10 mx-auto -mt-14 max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-[#c7ddb5] bg-white p-6 sm:p-9 lg:p-11 shadow-card transition-colors duration-500 dark:border-[#4b6043] dark:bg-[#132A15]">
          {/* Top Featured Welcome / Study Spotlight Row */}
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div data-sr="up" className="lg:col-span-7 space-y-4">
              <div className="flex flex-wrap items-center gap-2">
                <Badge tone="leaf">
                  {primaryReading ? "Active Study Quest" : "Daily Study Overview"}
                </Badge>
                {data.weeklyRank && (
                  <Badge tone="sage">
                    Weekly Rank #{data.weeklyRank.rank} · {data.weeklyRank.score} pts
                  </Badge>
                )}
              </div>

              <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.65rem] font-bold leading-[1.15] text-[#0F2E12] dark:text-white">
                Welcome to PsychQuest!
              </h2>

              <p className="max-w-xl text-sm sm:text-base leading-relaxed text-[#4b6043] dark:text-[#CFE1B9]">
                {primaryReading ? (
                  <>
                    You are currently{" "}
                    <strong className="font-bold text-[#245A1F] dark:text-[#A9C78B]">
                      {primaryReading.percent}% through &ldquo;{primaryReading.title}&rdquo;
                    </strong>
                    , with{" "}
                    <strong className="font-bold text-[#245A1F] dark:text-[#A9C78B]">
                      {data.dueFlashcards} Leitner flashcards
                    </strong>{" "}
                    ready for spaced-repetition review today.
                  </>
                ) : (
                  <>
                    Explore curated psychology modules, reinforce bolded key terms
                    through Leitner spaced repetition, and test mastery in weekly
                    timed challenges.
                  </>
                )}
              </p>

              {/* Signature Forest Green Accent Rule from 4.webp */}
              <div className="h-1 w-16 rounded-full bg-[#3F7A2E] dark:bg-[#87ab69]" />

              {/* 4 KPI Summary Stat Pills */}
              <div
                data-sr-group=""
                data-sr="up"
                data-sr-stagger="100"
                className="grid grid-cols-2 gap-3 pt-2 sm:grid-cols-4"
              >
                <Link
                  href="/study"
                  data-sr-item=""
                  className="group rounded-2xl border border-[#c7ddb5] bg-[#F4F7F1] p-3.5 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#6E9A47] hover:bg-[#ddead1]/70 dark:border-[#4b6043] dark:bg-[#0F2E12]/65"
                >
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#606F49] dark:text-[#97A97C]">
                    In Progress
                  </p>
                  <p className="mt-1 font-serif text-2xl font-bold text-[#0F2E12] dark:text-white">
                    {data.continueReading.length}
                  </p>
                  <p className="text-[11px] text-[#3F7A2E] dark:text-[#A9C78B]">
                    Active modules →
                  </p>
                </Link>

                <Link
                  href="/practice/flashcards"
                  data-sr-item=""
                  className="group rounded-2xl border border-[#c7ddb5] bg-[#F4F7F1] p-3.5 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#6E9A47] hover:bg-[#ddead1]/70 dark:border-[#4b6043] dark:bg-[#0F2E12]/65"
                >
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#606F49] dark:text-[#97A97C]">
                    Due Cards
                  </p>
                  <p className="mt-1 font-serif text-2xl font-bold text-[#245A1F] dark:text-[#A9C78B]">
                    {data.dueFlashcards}
                  </p>
                  <p className="text-[11px] text-[#3F7A2E] dark:text-[#A9C78B]">
                    Leitner deck →
                  </p>
                </Link>

                <Link
                  href="/challenge/leaderboard"
                  data-sr-item=""
                  className="group rounded-2xl border border-[#c7ddb5] bg-[#F4F7F1] p-3.5 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#6E9A47] hover:bg-[#ddead1]/70 dark:border-[#4b6043] dark:bg-[#0F2E12]/65"
                >
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#606F49] dark:text-[#97A97C]">
                    Weekly Rank
                  </p>
                  <p className="mt-1 font-serif text-2xl font-bold text-[#0F2E12] dark:text-white">
                    {data.weeklyRank ? `#${data.weeklyRank.rank}` : "—"}
                  </p>
                  <p className="text-[11px] text-[#3F7A2E] dark:text-[#A9C78B]">
                    {data.weeklyRank ? `${data.weeklyRank.score} pts` : "View board →"}
                  </p>
                </Link>

                <Link
                  href="/challenge"
                  data-sr-item=""
                  className="group rounded-2xl border border-[#c7ddb5] bg-[#F4F7F1] p-3.5 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#6E9A47] hover:bg-[#ddead1]/70 dark:border-[#4b6043] dark:bg-[#0F2E12]/65"
                >
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#606F49] dark:text-[#97A97C]">
                    Challenges
                  </p>
                  <p className="mt-1 font-serif text-2xl font-bold text-[#0F2E12] dark:text-white">
                    {data.challenges.length}
                  </p>
                  <p className="text-[11px] text-[#3F7A2E] dark:text-[#A9C78B]">
                    Timed sprints →
                  </p>
                </Link>
              </div>

              {/* Primary CTA Buttons (MyCode rounded-full hover style) */}
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Link
                  href={primaryHref}
                  className="inline-flex items-center gap-2 rounded-full border-2 border-[#245A1F] bg-[#245A1F] px-6 py-2.5 text-sm font-semibold text-white shadow-xs transition-all duration-300 hover:bg-[#3F7A2E] hover:border-[#3F7A2E]"
                >
                  <span>
                    {primaryReading ? "Continue Reading" : "Browse Study Center"}
                  </span>
                  <span aria-hidden="true">→</span>
                </Link>
                <Link
                  href="/practice/flashcards"
                  className="inline-flex items-center gap-2 rounded-full border-2 border-[#3F7A2E] bg-transparent px-6 py-2.5 text-sm font-semibold text-[#245A1F] transition-all duration-300 hover:bg-[#245A1F] hover:text-white dark:border-[#87ab69] dark:text-[#DCEBCA] dark:hover:bg-[#3F7A2E]"
                >
                  <span>Review Flashcards ({data.dueFlashcards})</span>
                </Link>
              </div>
            </div>

            {/* Right Organic Blob Psychology Illustration (matching 4.webp) */}
            <div data-sr="right" className="lg:col-span-5">
              <StudyHeroIllustration />
            </div>
          </div>

          {/* Section Divider */}
          <hr className="my-9 border-[#ddead1] dark:border-[#245A1F]" />

          {/* Lower Two-Column Workspace (4.webp Left "In this module" Card + Right Search & Numbered Sections) */}
          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
            {/* LEFT COLUMN: Sticky Directory & Progress Card */}
            <div data-sr="left" className="space-y-6 lg:sticky lg:top-22 lg:col-span-4">
              <div className="overflow-hidden rounded-2xl border border-[#c7ddb5] bg-[#FAFDF8] shadow-card dark:border-[#4b6043] dark:bg-[#163019]">
                {/* Deep Moss Card Header matching 4.webp */}
                <div className="flex items-center gap-2.5 bg-[#0F2E12] px-5 py-4 text-white">
                  <svg
                    className="h-4 w-4 text-[#A9C78B]"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    aria-hidden="true"
                  >
                    <path strokeLinecap="round" d="M4 6h16M4 12h16M4 18h10" />
                  </svg>
                  <span className="text-sm font-bold tracking-wide">
                    In your dashboard
                  </span>
                </div>

                {/* Numbered Jump List */}
                <ul className="divide-y divide-[#ddead1]/80 p-2.5 dark:divide-[#245A1F]">
                  {directoryItems.map((item) => (
                    <li key={item.num}>
                      <a
                        href={item.href}
                        className={`flex items-center justify-between gap-3 rounded-xl px-3.5 py-3 text-sm transition-all duration-200 ${
                          item.active
                            ? "border-l-4 border-[#3F7A2E] bg-[#ddead1]/85 font-bold text-[#0F2E12] dark:border-[#95bb72] dark:bg-[#245A1F] dark:text-white"
                            : "text-[#4b6043] hover:bg-[#DCEBCA]/60 hover:text-[#0F2E12] dark:text-[#CFE1B9] dark:hover:bg-[#245A1F]/40"
                        }`}
                      >
                        <span className="flex items-center gap-2.5">
                          <span className="text-xs font-extrabold text-[#3F7A2E] dark:text-[#A9C78B]">
                            {item.num}.
                          </span>
                          <span>{item.title}</span>
                        </span>
                        <span className="rounded-full bg-white/80 px-2 py-0.5 text-[11px] font-semibold text-[#4b6043] dark:bg-[#0F2E12]/70 dark:text-[#B5C99A]">
                          {item.meta}
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>

                {/* Bottom "Your progress" Bar matching 4.webp */}
                <div className="border-t border-[#ddead1] bg-[#F4F7F1] px-5 py-4 dark:border-[#245A1F] dark:bg-[#0F2E12]/60">
                  <div className="flex items-center justify-between text-xs font-bold text-[#0F2E12] dark:text-[#DCEBCA]">
                    <span>Your progress</span>
                    <Link
                      href="/account/progress"
                      className="text-[#3F7A2E] hover:underline dark:text-[#A9C78B]"
                    >
                      Details →
                    </Link>
                  </div>
                  <div className="mt-2.5 flex items-center gap-3">
                    <div className="h-2 flex-1 overflow-hidden rounded-full bg-[#ddead1] dark:bg-[#173D1A]">
                      <div
                        className="h-full rounded-full bg-[#3F7A2E] transition-all duration-700 dark:bg-[#87ab69]"
                        style={{ width: `${overallProgress}%` }}
                      />
                    </div>
                    <span className="text-xs font-bold text-[#4b6043] dark:text-[#B5C99A]">
                      {overallProgress}% complete
                    </span>
                  </div>
                </div>
              </div>

              {/* Curriculum Subject Shortcuts Card */}
              <div className="rounded-2xl border border-[#c7ddb5] bg-[#FAFDF8] p-5 dark:border-[#4b6043]/70 dark:bg-[#163019]">
                <div className="flex items-center justify-between">
                  <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-[#4b6043] dark:text-[#A9C78B]">
                    Curriculum Tracks
                  </h3>
                  <Link
                    href="/study"
                    className="text-xs font-semibold text-[#245A1F] hover:underline dark:text-[#CFE1B9]"
                  >
                    All →
                  </Link>
                </div>
                <div className="mt-3.5 flex flex-wrap gap-2">
                  {data.categories.map((cat) => (
                    <Link
                      key={cat.id}
                      href={`/study?category=${cat.slug}`}
                      className="rounded-full border border-[#b3cf99] bg-[#ddead1]/65 px-3 py-1.5 text-xs font-semibold text-[#245A1F] transition-colors hover:bg-[#245A1F] hover:text-white dark:border-[#4b6043] dark:bg-[#245A1F]/40 dark:text-[#DCEBCA] dark:hover:bg-[#3F7A2E]"
                    >
                      {cat.name}
                    </Link>
                  ))}
                  {data.subjects.slice(0, 4).map((subj) => (
                    <Link
                      key={subj.id}
                      href={`/study?subject=${subj.slug}`}
                      className="rounded-full border border-[#C2D5AA] bg-white px-3 py-1 text-xs font-medium text-[#4b6043] transition-colors hover:border-[#6E9A47] hover:text-[#0F2E12] dark:border-[#4b6043] dark:bg-[#0F2E12]/50 dark:text-[#B5C99A]"
                    >
                      {subj.name}
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            {/* RIGHT COLUMN: Search Bar + Numbered Sections 01–05 */}
            <div className="space-y-10 lg:col-span-8">
              {/* Find a topic or term Search Bar (exact match to 4.webp) */}
              <div data-sr="up">
                <label
                  htmlFor="dashboard-search"
                  className="block text-sm font-bold text-[#0F2E12] dark:text-[#DCEBCA]"
                >
                  Find a topic or term
                </label>
                <form
                  action="/search"
                  method="get"
                  className="mt-2 flex items-center gap-2 rounded-full border border-[#B5C99A] bg-[#FAFDF8] px-4 py-1.5 shadow-xs transition-all duration-300 focus-within:border-[#3F7A2E] focus-within:ring-2 focus-within:ring-[#A9C78B]/50 dark:border-[#4b6043] dark:bg-[#0F2E12]/70"
                >
                  <svg
                    className="h-4 w-4 shrink-0 text-[#606F49] dark:text-[#97A97C]"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    aria-hidden="true"
                  >
                    <circle cx="11" cy="11" r="7" />
                    <path strokeLinecap="round" d="M20 20l-3.5-3.5" />
                  </svg>
                  <input
                    id="dashboard-search"
                    name="q"
                    type="search"
                    placeholder="Search modules, classical conditioning, key terms..."
                    className="w-full bg-transparent py-1.5 text-sm text-[#0F2E12] placeholder:text-[#728359] focus:outline-none dark:text-[#DCEBCA] dark:placeholder:text-[#97A97C]"
                  />
                  <button
                    type="submit"
                    className="shrink-0 rounded-full bg-[#245A1F] px-4 py-1.5 text-xs font-bold text-white transition-colors hover:bg-[#3F7A2E] cursor-pointer"
                  >
                    Search
                  </button>
                </form>
              </div>

              {/* SECTION 01: Continue Reading */}
              <section id="section-reading" data-sr="up" className="scroll-mt-24 space-y-4">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <div className="flex items-baseline gap-3">
                    <span className="text-3xl font-extrabold tracking-tight text-[#3F7A2E] dark:text-[#95bb72]">
                      01
                    </span>
                    <h3 className="font-serif text-2xl font-bold text-[#0F2E12] dark:text-white">
                      Continue Reading
                    </h3>
                  </div>
                  <Link
                    href="/study"
                    className="text-xs font-bold text-[#245A1F] hover:underline dark:text-[#A9C78B]"
                  >
                    Open Study Center →
                  </Link>
                </div>

                {data.continueReading.length === 0 ? (
                  <div className="rounded-2xl border border-[#c7ddb5] bg-[#FAFDF8] p-6 text-sm text-[#4b6043] dark:border-[#4b6043]/70 dark:bg-[#163019] dark:text-[#CFE1B9]">
                    <p className="font-semibold text-[#0F2E12] dark:text-white">
                      You have not started a module yet.
                    </p>
                    <p className="mt-1">
                      Visit the{" "}
                      <Link href="/study" className="font-bold text-[#245A1F] underline dark:text-[#A9C78B]">
                        Study Center
                      </Link>{" "}
                      to begin reading your first psychology module and unlock automatic flashcards.
                    </p>
                  </div>
                ) : (
                  <div
                    data-sr-group=""
                    data-sr="up"
                    data-sr-stagger="110"
                    className="space-y-3"
                  >
                    {data.continueReading.map((mod) => {
                      const href = mod.last_section_id
                        ? `/study/${mod.slug}?s=${mod.last_section_id}`
                        : `/study/${mod.slug}`;
                      return (
                        <div
                          key={mod.id}
                          data-sr-item=""
                          className="group flex flex-col justify-between gap-4 rounded-2xl border border-[#c7ddb5] bg-[#FAFDF8] p-5 shadow-news sm:flex-row sm:items-center dark:border-[#4b6043]/70 dark:bg-[#163019]"
                        >
                          <div className="flex items-center gap-4">
                            <ProgressRing percent={mod.percent} size={50} />
                            <div>
                              <h4 className="font-serif text-lg font-bold text-[#0F2E12] group-hover:text-[#245A1F] dark:text-white dark:group-hover:text-[#A9C78B]">
                                <Link href={href}>{mod.title}</Link>
                              </h4>
                              <div className="mt-1.5 flex items-center gap-3">
                                <div className="h-1.5 w-32 sm:w-44 overflow-hidden rounded-full bg-[#ddead1] dark:bg-[#0F2E12]">
                                  <div
                                    className="h-full rounded-full bg-[#3F7A2E] dark:bg-[#87ab69]"
                                    style={{ width: `${mod.percent}%` }}
                                  />
                                </div>
                                <span className="text-xs font-semibold text-[#606F49] dark:text-[#A6B98B]">
                                  {mod.percent}% read
                                </span>
                              </div>
                            </div>
                          </div>

                          <Link
                            href={href}
                            className="inline-flex items-center justify-center gap-1.5 self-start rounded-full border border-[#3F7A2E] bg-white px-4 py-2 text-xs font-bold text-[#245A1F] transition-all duration-300 hover:bg-[#245A1F] hover:text-white sm:self-center dark:bg-[#0F2E12] dark:text-[#DCEBCA] dark:hover:bg-[#3F7A2E]"
                          >
                            <span>Resume Section</span>
                            <span aria-hidden="true">→</span>
                          </Link>
                        </div>
                      );
                    })}
                  </div>
                )}
              </section>

              <hr className="border-[#ddead1] dark:border-[#245A1F]" />

              {/* SECTION 02: Flashcards & Practice Mastery (modeled on 02 section in 4.webp) */}
              <section id="section-practice" data-sr="up" className="scroll-mt-24 space-y-5">
                <div className="grid grid-cols-1 items-center gap-6 sm:grid-cols-12">
                  <div className="sm:col-span-7 space-y-2.5">
                    <div className="flex items-baseline gap-3">
                      <span className="text-3xl font-extrabold tracking-tight text-[#3F7A2E] dark:text-[#95bb72]">
                        02
                      </span>
                      <h3 className="font-serif text-2xl font-bold text-[#0F2E12] dark:text-white">
                        Flashcards &amp; Practice Mastery
                      </h3>
                    </div>
                    <p className="text-sm leading-relaxed text-[#4b6043] dark:text-[#CFE1B9]">
                      Every bolded key term in your modules feeds automatically into
                      your 5-box{" "}
                      <strong className="font-semibold text-[#0F2E12] dark:text-white">
                        Leitner spaced-repetition deck
                      </strong>{" "}
                      and custom practice quizzes.
                    </p>
                  </div>

                  <div className="flex justify-start sm:col-span-5 sm:justify-end">
                    <MasteryGearsIllustration />
                  </div>
                </div>

                <div
                  data-sr-group=""
                  data-sr="up"
                  data-sr-stagger="120"
                  className="grid grid-cols-1 gap-4 sm:grid-cols-3"
                >
                  <Link
                    href="/practice/flashcards"
                    data-sr-item=""
                    className="group flex flex-col justify-between rounded-2xl border border-[#b3cf99] bg-gradient-to-br from-[#ddead1]/85 to-[#FAFDF8] p-5 shadow-news hover:-translate-y-1 dark:border-[#4b6043] dark:from-[#245A1F]/55 dark:to-[#163019]"
                  >
                    <div>
                      <Badge tone="moss">{data.dueFlashcards} Due Today</Badge>
                      <h4 className="mt-3 font-serif text-lg font-bold text-[#0F2E12] dark:text-white">
                        Leitner Flashcards
                      </h4>
                      <p className="mt-1 text-xs leading-relaxed text-[#4b6043] dark:text-[#B5C99A]">
                        Flip key-term cards and advance mastered concepts from Box 1
                        to Box 5.
                      </p>
                    </div>
                    <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-[#245A1F] group-hover:translate-x-0.5 transition-transform dark:text-[#A9C78B]">
                      Review Deck →
                    </span>
                  </Link>

                  <Link
                    href="/practice"
                    data-sr-item=""
                    className="group flex flex-col justify-between rounded-2xl border border-[#c7ddb5] bg-[#FAFDF8] p-5 shadow-news hover:-translate-y-1 dark:border-[#4b6043]/70 dark:bg-[#163019]"
                  >
                    <div>
                      <Badge tone="leaf">Untimed Drill</Badge>
                      <h4 className="mt-3 font-serif text-lg font-bold text-[#0F2E12] dark:text-white">
                        Custom Practice
                      </h4>
                      <p className="mt-1 text-xs leading-relaxed text-[#4b6043] dark:text-[#B5C99A]">
                        Mix multiple choice, identification, and true/false items across
                        any module.
                      </p>
                    </div>
                    <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-[#245A1F] group-hover:translate-x-0.5 transition-transform dark:text-[#A9C78B]">
                      Configure Quiz →
                    </span>
                  </Link>

                  <Link
                    href="/practice/weak-spots"
                    data-sr-item=""
                    className="group flex flex-col justify-between rounded-2xl border border-[#c7ddb5] bg-[#FAFDF8] p-5 shadow-news hover:-translate-y-1 dark:border-[#4b6043]/70 dark:bg-[#163019]"
                  >
                    <div>
                      <Badge tone="sage">Adaptive Focus</Badge>
                      <h4 className="mt-3 font-serif text-lg font-bold text-[#0F2E12] dark:text-white">
                        Weak-Spots Quiz
                      </h4>
                      <p className="mt-1 text-xs leading-relaxed text-[#4b6043] dark:text-[#B5C99A]">
                        Drill the exact concepts and definitions you missed most in
                        recent attempts.
                      </p>
                    </div>
                    <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-[#245A1F] group-hover:translate-x-0.5 transition-transform dark:text-[#A9C78B]">
                      Target Weak Spots →
                    </span>
                  </Link>
                </div>
              </section>

              <hr className="border-[#ddead1] dark:border-[#245A1F]" />

              {/* SECTION 03: Active Timed Challenges */}
              <section id="section-challenges" data-sr="up" className="scroll-mt-24 space-y-4">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <div className="flex items-baseline gap-3">
                    <span className="text-3xl font-extrabold tracking-tight text-[#3F7A2E] dark:text-[#95bb72]">
                      03
                    </span>
                    <h3 className="font-serif text-2xl font-bold text-[#0F2E12] dark:text-white">
                      Active Timed Challenges
                    </h3>
                  </div>
                  <Link
                    href="/challenge"
                    className="text-xs font-bold text-[#245A1F] hover:underline dark:text-[#A9C78B]"
                  >
                    All Challenges →
                  </Link>
                </div>

                {data.challenges.length === 0 ? (
                  <div className="rounded-2xl border border-[#c7ddb5] bg-[#FAFDF8] p-6 text-sm text-[#4b6043] dark:border-[#4b6043]/70 dark:bg-[#163019] dark:text-[#CFE1B9]">
                    No active timed challenges right now. Check back soon or practice in
                    untimed mode!
                  </div>
                ) : (
                  <div
                    data-sr-group=""
                    data-sr="up"
                    data-sr-stagger="120"
                    className="grid grid-cols-1 gap-4 md:grid-cols-2"
                  >
                    {data.challenges.map((challenge) => {
                      const minutes = Math.max(
                        1,
                        Math.round(challenge.time_limit_seconds / 60),
                      );
                      return (
                        <article
                          key={challenge.id}
                          data-sr-item=""
                          className="flex flex-col justify-between rounded-2xl border border-[#c7ddb5] bg-[#FAFDF8] p-5 shadow-news dark:border-[#4b6043]/70 dark:bg-[#163019]"
                        >
                          <div>
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <Badge tone={challenge.playedThisWeek ? "sage" : "moss"}>
                                {challenge.playedThisWeek
                                  ? "Counted This Week"
                                  : "Weekly Ranked"}
                              </Badge>
                              <span className="text-xs font-bold text-[#4b6043] dark:text-[#A9C78B]">
                                {challenge.question_count} Qs · {minutes} min
                              </span>
                            </div>

                            <h4 className="mt-3 font-serif text-lg font-bold text-[#0F2E12] dark:text-white">
                              {challenge.title}
                            </h4>
                            {challenge.description && (
                              <p className="mt-1.5 text-xs leading-relaxed text-[#606F49] dark:text-[#B5C99A]">
                                {challenge.description}
                              </p>
                            )}

                            <div className="mt-3 flex flex-wrap gap-1.5">
                              {challenge.question_types.map((qt) => (
                                <span
                                  key={qt}
                                  className="rounded-md bg-[#ddead1]/70 px-2 py-0.5 text-[10px] font-semibold text-[#245A1F] dark:bg-[#245A1F]/50 dark:text-[#CFE1B9]"
                                >
                                  {formatQuestionType(qt)}
                                </span>
                              ))}
                            </div>
                          </div>

                          <div className="mt-5 flex items-center justify-between border-t border-[#ddead1] pt-3.5 dark:border-[#245A1F]">
                            <span className="text-xs font-semibold text-[#4b6043] dark:text-[#A6B98B]">
                              {challenge.best
                                ? `Personal best: ${challenge.best.score} pts`
                                : "Not attempted yet"}
                            </span>
                            <Link
                              href="/challenge"
                              className="rounded-full bg-[#245A1F] px-4 py-1.5 text-xs font-bold text-white transition-colors hover:bg-[#3F7A2E]"
                            >
                              Enter →
                            </Link>
                          </div>
                        </article>
                      );
                    })}
                  </div>
                )}
              </section>

              <hr className="border-[#ddead1] dark:border-[#245A1F]" />

              {/* SECTION 04: Weekly Standing & Leaderboard */}
              <section id="section-leaderboard" data-sr="up" className="scroll-mt-24 space-y-4">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <div className="flex items-baseline gap-3">
                    <span className="text-3xl font-extrabold tracking-tight text-[#3F7A2E] dark:text-[#95bb72]">
                      04
                    </span>
                    <h3 className="font-serif text-2xl font-bold text-[#0F2E12] dark:text-white">
                      This Week&apos;s Standing
                    </h3>
                  </div>
                  <span className="text-xs text-[#606F49] dark:text-[#A6B98B]">
                    First qualifying attempt per challenge counts toward weekly rank
                  </span>
                </div>

                <LeaderboardTable
                  rows={data.weeklyLeaderboard}
                  weeklyRank={data.weeklyRank}
                />
              </section>

              <hr className="border-[#ddead1] dark:border-[#245A1F]" />

              {/* SECTION 05: Published Module Library */}
              <section id="section-library" data-sr="up" className="scroll-mt-24 space-y-4">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <div className="flex items-baseline gap-3">
                    <span className="text-3xl font-extrabold tracking-tight text-[#3F7A2E] dark:text-[#95bb72]">
                      05
                    </span>
                    <h3 className="font-serif text-2xl font-bold text-[#0F2E12] dark:text-white">
                      Published Module Library
                    </h3>
                  </div>
                  <Link
                    href="/study"
                    className="text-xs font-bold text-[#245A1F] hover:underline dark:text-[#A9C78B]"
                  >
                    Browse All Modules →
                  </Link>
                </div>

                {data.libraryModules.length === 0 ? (
                  <div className="rounded-2xl border border-[#c7ddb5] bg-[#FAFDF8] p-6 text-sm text-[#4b6043] dark:border-[#4b6043]/70 dark:bg-[#163019] dark:text-[#CFE1B9]">
                    No published modules yet. Faculty admins can publish modules from the{" "}
                    <Link href="/admin/modules" className="font-bold text-[#245A1F] underline dark:text-[#A9C78B]">
                      Admin Console
                    </Link>
                    .
                  </div>
                ) : (
                  <div
                    data-sr-group=""
                    data-sr="up"
                    data-sr-stagger="120"
                    className="grid grid-cols-1 gap-4 md:grid-cols-2"
                  >
                    {data.libraryModules.slice(0, 4).map((module) => (
                      <ModuleCard key={module.id} module={module} />
                    ))}
                  </div>
                )}
              </section>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function DashboardSkeleton() {
  return (
    <div className="pb-16">
      <div className="h-52 bg-gradient-to-br from-[#0F2E12] via-[#1C491B] to-[#4b6043]" />
      <div className="mx-auto -mt-14 max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="h-[560px] animate-pulse rounded-3xl border border-[#c7ddb5] bg-white p-8 dark:border-[#4b6043] dark:bg-[#132A15]" />
      </div>
    </div>
  );
}

export default function DashboardPage() {
  return (
    <Suspense fallback={<DashboardSkeleton />}>
      <DashboardContent />
    </Suspense>
  );
}
