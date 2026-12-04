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

function DirectoryIcon({ num }: { num: string }) {
  switch (num) {
    case "01":
      return (
        <svg className="h-4 w-4 shrink-0 text-[#3F7A2E]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
          <rect x="5" y="3" width="14" height="18" rx="2" />
          <path strokeLinecap="round" d="M9 8h6M9 12h6M9 16h4" />
        </svg>
      );
    case "02":
      return (
        <svg className="h-4 w-4 shrink-0 text-[#3F7A2E]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
          <rect x="3" y="6" width="18" height="12" rx="2" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4" />
        </svg>
      );
    case "03":
      return (
        <svg className="h-4 w-4 shrink-0 text-[#3F7A2E]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
          <circle cx="12" cy="13" r="8" />
          <path strokeLinecap="round" d="M12 9v4l2.5 2M9.5 3h5" />
        </svg>
      );
    case "04":
      return (
        <svg className="h-4 w-4 shrink-0 text-[#3F7A2E]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
          <path strokeLinecap="round" strokeLinejoin="round" d="M8 21h8M12 17v4M6 4h12v5a6 6 0 01-12 0V4z" />
        </svg>
      );
    default:
      return (
        <svg className="h-4 w-4 shrink-0 text-[#3F7A2E]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
          <path strokeLinecap="round" strokeLinejoin="round" d="M4 5.5A2.5 2.5 0 016.5 3H20v16H6.5A2.5 2.5 0 004 21.5V5.5z" />
        </svg>
      );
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
      shortTitle: "Reading",
      title: "Continue Reading",
      meta: `${data.continueReading.length} active`,
      href: "#section-reading",
      active: true,
    },
    {
      num: "02",
      shortTitle: "Practice",
      title: "Flashcards & Practice",
      meta: `${data.dueFlashcards} due`,
      href: "#section-practice",
      active: false,
    },
    {
      num: "03",
      shortTitle: "Challenges",
      title: "Timed Challenges",
      meta: `${data.challenges.length} live`,
      href: "#section-challenges",
      active: false,
    },
    {
      num: "04",
      shortTitle: "Standing",
      title: "Weekly Standing",
      meta: data.weeklyRank ? `#${data.weeklyRank.rank}` : "Board",
      href: "#section-leaderboard",
      active: false,
    },
    {
      num: "05",
      shortTitle: "Library",
      title: "Module Library",
      meta: `${data.libraryModules.length} open`,
      href: "#section-library",
      active: false,
    },
  ];

  return (
    <div className="sm:pb-14">
      {/* 1. Mobile-First Deep Moss Header Banner (compact on phone -> 4.webp hero on sm+/lg+) */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#0F2E12] via-[#18441B] to-[#4b6043] px-4 pb-10 pt-4 text-white sm:px-6 sm:pb-20 sm:pt-9 lg:px-8 lg:pb-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage:
              "radial-gradient(circle at 82% 32%, rgba(169,199,139,0.22) 0%, transparent 44%), linear-gradient(128deg, rgba(15,46,18,0.68) 0%, rgba(36,90,31,0.26) 54%, rgba(151,169,124,0.22) 100%)",
          }}
        />
        <svg
          aria-hidden="true"
          viewBox="0 0 600 260"
          className="pointer-events-none absolute right-0 top-0 hidden h-full w-auto opacity-15 sm:block"
          fill="none"
        >
          <path d="M220 0L420 260H600V0H220Z" fill="#A9C78B" />
          <path d="M360 0L160 260H340L520 0H360Z" fill="#6E9A47" />
        </svg>

        <div className="relative mx-auto flex max-w-7xl items-center justify-between gap-3">
          <div className="min-w-0 flex-1">
            {/* Breadcrumb trail matching 4.webp */}
            <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-medium text-[#A9C78B] sm:text-xs">
              <span className="truncate">{data.profile.course || "BS Psychology"}</span>
              <span aria-hidden="true">›</span>
              <span className="text-[#DCEBCA]">Dashboard</span>
            </div>

            <h1 className="mt-1.5 font-serif text-[1.45rem] font-bold leading-tight tracking-tight text-white sm:mt-2.5 sm:text-4xl lg:text-[2.5rem]">
              Welcome back, {data.profile.display_name}
            </h1>
            <p className="mt-0.5 truncate text-xs text-[#DCEBCA]/90 sm:mt-1 sm:text-base">
              {data.profile.course || "College of Arts & Sciences"}
              {data.profile.year_level ? ` · Year ${data.profile.year_level}` : ""}
              {data.profile.section ? ` · Section ${data.profile.section}` : ""}
            </p>
          </div>

          {/* Mobile compact progress ring (< sm); Desktop 4.webp Crest Medallion (sm+) */}
          <div className="shrink-0 sm:hidden">
            <div className="flex flex-col items-center rounded-2xl border border-white/15 bg-[#0F2E12]/55 px-2.5 py-2 backdrop-blur-xs">
              <ProgressRing
                percent={overallProgress}
                size={42}
                strokeWidth={4}
                tone="dark"
              />
              <span className="mt-1 text-[9px] font-semibold uppercase tracking-wider text-[#B5C99A]">
                Overall
              </span>
            </div>
          </div>

          <div className="hidden shrink-0 sm:block">
            <HeroCrestMedallion />
          </div>
        </div>
      </section>

      {/* 2. Mobile-First Full-Bleed Rounded Sheet -> sm+/lg+ Floating 4.webp Card */}
      <div className="relative z-10 -mt-5 sm:mx-auto sm:-mt-12 sm:max-w-7xl sm:px-6 lg:px-8">
        <div className="rounded-t-[26px] border-t border-[#ddead1] bg-[#FCFDFB] px-4 pb-8 pt-5 shadow-sheet sm:rounded-3xl sm:border sm:p-8 sm:shadow-card lg:p-10">
          {/* 3. Above-the-Fold Mobile Action Spotlight + Desktop Illustration */}
          <div className="grid grid-cols-1 items-center gap-6 md:grid-cols-12 lg:gap-8">
            <div data-sr="up" className="space-y-3.5 md:col-span-7 sm:space-y-4">
              <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
                <Badge tone="leaf">
                  {primaryReading ? "Continue Study" : "Student Overview"}
                </Badge>
                {data.weeklyRank && (
                  <Badge tone="sage">
                    Rank #{data.weeklyRank.rank} · {data.weeklyRank.score} pts
                  </Badge>
                )}
              </div>

              <h2 className="font-serif text-xl font-bold leading-snug text-[#0F2E12] sm:text-3xl lg:text-[2.45rem] lg:leading-[1.15]">
                {primaryReading ? primaryReading.title : "PsychQuest Study Hub"}
              </h2>

              <p className="max-w-xl text-xs leading-relaxed text-[#4b6043] sm:text-base">
                {primaryReading ? (
                  <>
                    <strong className="font-semibold text-[#245A1F]">
                      {primaryReading.percent}% complete
                    </strong>{" "}
                    ·{" "}
                    <strong className="font-semibold text-[#245A1F]">
                      {data.dueFlashcards} flashcards
                    </strong>{" "}
                    ready for spaced-repetition review today.
                  </>
                ) : (
                  <>
                    Read published psychology modules, review key-term flashcards,
                    and compete in weekly timed challenges.
                  </>
                )}
              </p>

              {/* Signature 4.webp Forest Green Accent Bar */}
              <div className="h-1 w-12 rounded-full bg-[#3F7A2E] sm:w-14" />

              {/* Mobile-First Thumb Action Buttons RIGHT ABOVE THE FOLD */}
              <div className="grid grid-cols-2 gap-2.5 pt-1 sm:flex sm:flex-wrap sm:items-center sm:gap-3">
                <Link
                  href={primaryHref}
                  className="inline-flex min-h-12 items-center justify-center gap-1.5 rounded-full bg-[#245A1F] px-4 py-2.5 text-xs font-bold text-white shadow-xs transition-all active:scale-[0.98] hover:bg-[#3F7A2E] sm:min-h-11 sm:px-6 sm:text-sm"
                >
                  <span className="truncate">
                    {primaryReading ? "Resume Module" : "Study Library"}
                  </span>
                  <span aria-hidden="true">→</span>
                </Link>
                <Link
                  href="/practice/flashcards"
                  className="inline-flex min-h-12 items-center justify-center gap-1.5 rounded-full border-2 border-[#3F7A2E] bg-white px-4 py-2.5 text-xs font-bold text-[#245A1F] transition-all active:scale-[0.98] hover:bg-[#245A1F] hover:text-white sm:min-h-11 sm:px-6 sm:text-sm"
                >
                  <span className="truncate">
                    Flashcards ({data.dueFlashcards})
                  </span>
                </Link>
              </div>

              {/* Compact Single-Row 4-KPI Strip on Mobile -> Spacious Tiles on sm+ */}
              <div
                data-sr-group=""
                data-sr="up"
                data-sr-stagger="65"
                className="grid grid-cols-4 gap-2 pt-1 sm:gap-3"
              >
                <Link
                  href="/study"
                  data-sr-item=""
                  className="rounded-2xl border border-[#c7ddb5] bg-[#F4F7F1] px-2.5 py-2.5 text-center transition-colors active:bg-[#ddead1] hover:border-[#6E9A47] sm:p-3 sm:text-left"
                >
                  <p className="truncate text-[9.5px] font-bold uppercase tracking-wider text-[#606F49] sm:text-[10px]">
                    Reading
                  </p>
                  <p className="mt-0.5 font-serif text-lg font-bold text-[#0F2E12] sm:text-2xl">
                    {data.continueReading.length}
                  </p>
                  <p className="hidden text-[11px] font-medium text-[#3F7A2E] sm:block">
                    In progress
                  </p>
                </Link>

                <Link
                  href="/practice/flashcards"
                  data-sr-item=""
                  className="rounded-2xl border border-[#c7ddb5] bg-[#F4F7F1] px-2.5 py-2.5 text-center transition-colors active:bg-[#ddead1] hover:border-[#6E9A47] sm:p-3 sm:text-left"
                >
                  <p className="truncate text-[9.5px] font-bold uppercase tracking-wider text-[#606F49] sm:text-[10px]">
                    Due
                  </p>
                  <p className="mt-0.5 font-serif text-lg font-bold text-[#245A1F] sm:text-2xl">
                    {data.dueFlashcards}
                  </p>
                  <p className="hidden text-[11px] font-medium text-[#3F7A2E] sm:block">
                    Review deck
                  </p>
                </Link>

                <Link
                  href="/challenge/leaderboard"
                  data-sr-item=""
                  className="rounded-2xl border border-[#c7ddb5] bg-[#F4F7F1] px-2.5 py-2.5 text-center transition-colors active:bg-[#ddead1] hover:border-[#6E9A47] sm:p-3 sm:text-left"
                >
                  <p className="truncate text-[9.5px] font-bold uppercase tracking-wider text-[#606F49] sm:text-[10px]">
                    Rank
                  </p>
                  <p className="mt-0.5 font-serif text-lg font-bold text-[#0F2E12] sm:text-2xl">
                    {data.weeklyRank ? `#${data.weeklyRank.rank}` : "—"}
                  </p>
                  <p className="hidden text-[11px] font-medium text-[#3F7A2E] sm:block">
                    {data.weeklyRank ? `${data.weeklyRank.score} pts` : "Unranked"}
                  </p>
                </Link>

                <Link
                  href="/challenge"
                  data-sr-item=""
                  className="rounded-2xl border border-[#c7ddb5] bg-[#F4F7F1] px-2.5 py-2.5 text-center transition-colors active:bg-[#ddead1] hover:border-[#6E9A47] sm:p-3 sm:text-left"
                >
                  <p className="truncate text-[9.5px] font-bold uppercase tracking-wider text-[#606F49] sm:text-[10px]">
                    Live
                  </p>
                  <p className="mt-0.5 font-serif text-lg font-bold text-[#0F2E12] sm:text-2xl">
                    {data.challenges.length}
                  </p>
                  <p className="hidden text-[11px] font-medium text-[#3F7A2E] sm:block">
                    Challenges
                  </p>
                </Link>
              </div>
            </div>

            {/* Decorative editorial illustration shown on md+ where horizontal room exists */}
            <div data-sr="right" className="hidden md:col-span-5 md:block">
              <StudyHeroIllustration />
            </div>
          </div>

          <hr className="my-5 border-[#ddead1] sm:my-8" />

          {/* 4. Mobile Search + Sticky Horizontal Section Jump Strip (< lg) / Desktop 4.webp 2-Column Layout (lg+) */}
          <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12 lg:gap-8">
            {/* LEFT COLUMN (Desktop lg+): Sticky "In this dashboard" Card matching 4.webp */}
            <aside
              data-sr="left"
              className="hidden space-y-5 lg:sticky lg:top-22 lg:col-span-4 lg:block"
            >
              <div className="overflow-hidden rounded-2xl border border-[#ddead1] bg-white shadow-card">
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
                    In this dashboard
                  </span>
                </div>

                <ul className="divide-y divide-[#EEF3E9] p-2.5">
                  {directoryItems.map((item) => (
                    <li key={item.num}>
                      <a
                        href={item.href}
                        className={`flex items-center justify-between gap-2.5 rounded-xl px-3.5 py-3 text-sm transition-colors ${
                          item.active
                            ? "border-l-4 border-[#3F7A2E] bg-[#ddead1]/65 font-semibold text-[#0F2E12]"
                            : "text-[#4b6043] hover:bg-[#F4F7F1] hover:text-[#0F2E12]"
                        }`}
                      >
                        <span className="flex items-center gap-2.5">
                          <span className="text-xs font-bold text-[#3F7A2E]">
                            {item.num}
                          </span>
                          <DirectoryIcon num={item.num} />
                          <span>{item.title}</span>
                        </span>
                        <span className="text-[11px] font-medium text-[#606F49]">
                          {item.meta}
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>

                <div className="border-t border-[#EEF3E9] bg-[#F8FAF6] px-5 py-4">
                  <div className="flex items-center justify-between text-xs font-semibold text-[#4b6043]">
                    <span>Your progress</span>
                    <Link
                      href="/account/progress"
                      className="text-[#245A1F] hover:underline"
                    >
                      View history
                    </Link>
                  </div>
                  <div className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-[#ddead1]">
                    <div
                      className="h-full rounded-full bg-[#3F7A2E] transition-all duration-700"
                      style={{ width: `${overallProgress}%` }}
                    />
                  </div>
                  <p className="mt-1.5 text-right text-[11px] font-medium text-[#606F49]">
                    {overallProgress}% complete
                  </p>
                </div>
              </div>
            </aside>

            {/* RIGHT COLUMN (Primary Mobile Feed -> lg:col-span-8) */}
            <div className="space-y-6 sm:space-y-9 lg:col-span-8">
              {/* Find a topic or term Search Bar (4.webp style, 16px mobile font) */}
              <div data-sr="up">
                <label
                  htmlFor="dashboard-search"
                  className="block text-xs font-bold uppercase tracking-wider text-[#4b6043] sm:text-sm sm:normal-case sm:tracking-normal sm:text-[#0F2E12]"
                >
                  Find a topic or term
                </label>
                <form
                  action="/search"
                  method="get"
                  className="mt-1.5 flex h-12 items-center gap-2 rounded-full border border-[#C2D5AA] bg-white pl-4 pr-1.5 shadow-2xs transition-all focus-within:border-[#3F7A2E] focus-within:ring-2 focus-within:ring-[#A9C78B]/55"
                >
                  <svg
                    className="h-4 w-4 shrink-0 text-[#6E9A47]"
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
                    enterKeyHint="search"
                    placeholder="Search modules or key terms..."
                    className="min-w-0 flex-1 bg-transparent text-base text-[#0F2E12] placeholder:text-[#728359] focus:outline-none md:text-sm"
                  />
                  <button
                    type="submit"
                    className="inline-flex h-9 shrink-0 items-center justify-center rounded-full bg-[#245A1F] px-4 text-xs font-bold text-white transition-colors active:scale-95 hover:bg-[#3F7A2E] cursor-pointer"
                  >
                    Search
                  </button>
                </form>
              </div>

              {/* Mobile Sticky Section Jump Strip (< lg) */}
              <nav
                aria-label="Dashboard sections"
                className="no-scrollbar sticky top-[calc(3.5rem+env(safe-area-inset-top))] z-30 -mx-4 flex snap-x items-center gap-2 overflow-x-auto border-y border-[#ddead1] bg-[#FCFDFB]/95 px-4 py-2 backdrop-blur-md sm:mx-0 sm:rounded-2xl sm:border lg:hidden"
              >
                {directoryItems.map((item) => (
                  <a
                    key={item.num}
                    href={item.href}
                    className={`min-h-8 shrink-0 snap-start inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold transition-colors ${
                      item.active
                        ? "bg-[#0F2E12] text-white"
                        : "border border-[#c7ddb5] bg-white text-[#245A1F] active:bg-[#ddead1]"
                    }`}
                  >
                    <span className={item.active ? "text-[#A9C78B]" : "text-[#3F7A2E]"}>
                      {item.num}
                    </span>
                    <span>{item.shortTitle}</span>
                  </a>
                ))}
              </nav>

              {/* SECTION 01: Continue Reading */}
              <section id="section-reading" data-sr="up" className="scroll-mt-28 space-y-3 sm:space-y-4">
                <div className="flex items-baseline justify-between gap-2">
                  <div className="flex items-baseline gap-2.5">
                    <span className="text-xl font-extrabold tracking-tight text-[#3F7A2E] sm:text-3xl">
                      01
                    </span>
                    <h3 className="font-serif text-lg font-bold text-[#0F2E12] sm:text-2xl">
                      Continue Reading
                    </h3>
                  </div>
                  <Link
                    href="/study"
                    className="shrink-0 text-xs font-bold text-[#245A1F] hover:underline"
                  >
                    All Modules →
                  </Link>
                </div>

                {data.continueReading.length === 0 ? (
                  <div className="rounded-2xl border border-[#c7ddb5] bg-[#F8FAF6] p-4 text-xs text-[#4b6043] sm:p-5 sm:text-sm">
                    <p className="font-semibold text-[#0F2E12]">
                      No modules in progress yet.
                    </p>
                    <p className="mt-1">
                      Open the{" "}
                      <Link href="/study" className="font-bold text-[#245A1F] underline">
                        Study Library
                      </Link>{" "}
                      to start reading your first psychology module.
                    </p>
                  </div>
                ) : (
                  <div
                    data-sr-group=""
                    data-sr="up"
                    data-sr-stagger="70"
                    className="space-y-2.5 sm:space-y-3"
                  >
                    {data.continueReading.map((mod) => {
                      const href = mod.last_section_id
                        ? `/study/${mod.slug}?s=${mod.last_section_id}`
                        : `/study/${mod.slug}`;
                      return (
                        <Link
                          key={mod.id}
                          href={href}
                          data-sr-item=""
                          className="group flex items-center justify-between gap-3 rounded-2xl border border-[#ddead1] bg-white p-3.5 shadow-news transition-all active:scale-[0.99] hover:border-[#87ab69] sm:p-4"
                        >
                          <div className="flex min-w-0 flex-1 items-center gap-3">
                            <ProgressRing percent={mod.percent} size={44} />
                            <div className="min-w-0 flex-1">
                              <h4 className="truncate font-serif text-sm font-bold text-[#0F2E12] group-hover:text-[#245A1F] sm:text-base">
                                {mod.title}
                              </h4>
                              <div className="mt-1.5 flex items-center gap-2">
                                <div className="h-1.5 max-w-36 flex-1 overflow-hidden rounded-full bg-[#ddead1]">
                                  <div
                                    className="h-full rounded-full bg-[#3F7A2E]"
                                    style={{ width: `${mod.percent}%` }}
                                  />
                                </div>
                                <span className="shrink-0 text-[11px] font-medium text-[#606F49]">
                                  {mod.percent}%
                                </span>
                              </div>
                            </div>
                          </div>

                          <span className="inline-flex h-9 shrink-0 items-center gap-1 rounded-full bg-[#F4F7F1] px-3 text-xs font-bold text-[#245A1F] group-hover:bg-[#245A1F] group-hover:text-white">
                            <span className="hidden xs:inline sm:inline">Continue</span>
                            <span aria-hidden="true">→</span>
                          </span>
                        </Link>
                      );
                    })}
                  </div>
                )}
              </section>

              <hr className="border-[#EEF3E9]" />

              {/* SECTION 02: Flashcards & Practice Mastery */}
              <section id="section-practice" data-sr="up" className="scroll-mt-28 space-y-3.5 sm:space-y-5">
                <div className="grid grid-cols-1 items-center gap-4 sm:grid-cols-12">
                  <div className="space-y-1.5 sm:col-span-7">
                    <div className="flex items-baseline gap-2.5">
                      <span className="text-xl font-extrabold tracking-tight text-[#3F7A2E] sm:text-3xl">
                        02
                      </span>
                      <h3 className="font-serif text-lg font-bold text-[#0F2E12] sm:text-2xl">
                        Flashcards &amp; Practice
                      </h3>
                    </div>
                    <p className="text-xs leading-relaxed text-[#4b6043] sm:text-sm">
                      Bolded key terms feed directly into your 5-box Leitner deck
                      and targeted weak-spot drills.
                    </p>
                  </div>

                  <div className="hidden sm:col-span-5 sm:flex sm:justify-end">
                    <MasteryGearsIllustration />
                  </div>
                </div>

                {/* Mobile: Compact Horizontal Touch Rows -> sm+: 3-Column Feature Cards */}
                <div
                  data-sr-group=""
                  data-sr="up"
                  data-sr-stagger="75"
                  className="grid grid-cols-1 gap-2.5 sm:grid-cols-3 sm:gap-3.5"
                >
                  <Link
                    href="/practice/flashcards"
                    data-sr-item=""
                    className="group flex items-center justify-between gap-3 rounded-2xl border border-[#b3cf99] bg-gradient-to-br from-[#ddead1]/80 to-white p-3.5 shadow-news active:scale-[0.99] sm:flex-col sm:items-start sm:p-5"
                  >
                    <div className="min-w-0 flex-1">
                      <Badge tone="moss">{data.dueFlashcards} Due</Badge>
                      <h4 className="mt-2 font-serif text-base font-bold text-[#0F2E12] sm:mt-3 sm:text-lg">
                        Leitner Flashcards
                      </h4>
                      <p className="mt-0.5 text-xs leading-relaxed text-[#4b6043]">
                        Spaced-repetition review across 5 mastery boxes.
                      </p>
                    </div>
                    <span className="shrink-0 text-xs font-bold text-[#245A1F] sm:mt-4">
                      Review →
                    </span>
                  </Link>

                  <Link
                    href="/practice"
                    data-sr-item=""
                    className="group flex items-center justify-between gap-3 rounded-2xl border border-[#ddead1] bg-white p-3.5 shadow-news active:scale-[0.99] sm:flex-col sm:items-start sm:p-5"
                  >
                    <div className="min-w-0 flex-1">
                      <Badge tone="leaf">Untimed</Badge>
                      <h4 className="mt-2 font-serif text-base font-bold text-[#0F2E12] sm:mt-3 sm:text-lg">
                        Custom Practice
                      </h4>
                      <p className="mt-0.5 text-xs leading-relaxed text-[#4b6043]">
                        Mix multiple choice, identification, and true/false.
                      </p>
                    </div>
                    <span className="shrink-0 text-xs font-bold text-[#245A1F] sm:mt-4">
                      Start →
                    </span>
                  </Link>

                  <Link
                    href="/practice/weak-spots"
                    data-sr-item=""
                    className="group flex items-center justify-between gap-3 rounded-2xl border border-[#ddead1] bg-white p-3.5 shadow-news active:scale-[0.99] sm:flex-col sm:items-start sm:p-5"
                  >
                    <div className="min-w-0 flex-1">
                      <Badge tone="sage">Adaptive</Badge>
                      <h4 className="mt-2 font-serif text-base font-bold text-[#0F2E12] sm:mt-3 sm:text-lg">
                        Weak Spots
                      </h4>
                      <p className="mt-0.5 text-xs leading-relaxed text-[#4b6043]">
                        Target key terms you missed in previous attempts.
                      </p>
                    </div>
                    <span className="shrink-0 text-xs font-bold text-[#245A1F] sm:mt-4">
                      Drill →
                    </span>
                  </Link>
                </div>
              </section>

              <hr className="border-[#EEF3E9]" />

              {/* SECTION 03: Active Timed Challenges */}
              <section id="section-challenges" data-sr="up" className="scroll-mt-28 space-y-3 sm:space-y-4">
                <div className="flex items-baseline justify-between gap-2">
                  <div className="flex items-baseline gap-2.5">
                    <span className="text-xl font-extrabold tracking-tight text-[#3F7A2E] sm:text-3xl">
                      03
                    </span>
                    <h3 className="font-serif text-lg font-bold text-[#0F2E12] sm:text-2xl">
                      Timed Challenges
                    </h3>
                  </div>
                  <Link
                    href="/challenge"
                    className="shrink-0 text-xs font-bold text-[#245A1F] hover:underline"
                  >
                    All Challenges →
                  </Link>
                </div>

                {data.challenges.length === 0 ? (
                  <div className="rounded-2xl border border-[#c7ddb5] bg-[#F8FAF6] p-4 text-xs text-[#4b6043] sm:p-5 sm:text-sm">
                    No timed challenges are open right now. Check back soon!
                  </div>
                ) : (
                  <div
                    data-sr-group=""
                    data-sr="up"
                    data-sr-stagger="75"
                    className="grid grid-cols-1 gap-3 md:grid-cols-2 sm:gap-4"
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
                          className="flex flex-col justify-between rounded-2xl border border-[#ddead1] bg-white p-4 shadow-news sm:p-5"
                        >
                          <div>
                            <div className="flex items-center justify-between gap-2">
                              <Badge tone={challenge.playedThisWeek ? "sage" : "moss"}>
                                {challenge.playedThisWeek
                                  ? "Counted"
                                  : "Weekly Ranked"}
                              </Badge>
                              <span className="text-xs font-bold text-[#4b6043]">
                                {challenge.question_count} Qs · {minutes}m
                              </span>
                            </div>

                            <h4 className="mt-2.5 font-serif text-base font-bold text-[#0F2E12] sm:text-lg">
                              {challenge.title}
                            </h4>
                            {challenge.description && (
                              <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[#606F49]">
                                {challenge.description}
                              </p>
                            )}

                            <div className="mt-2.5 flex flex-wrap gap-1.5">
                              {challenge.question_types.map((qt) => (
                                <span
                                  key={qt}
                                  className="rounded-md bg-[#ddead1]/70 px-2 py-0.5 text-[10px] font-semibold text-[#245A1F]"
                                >
                                  {formatQuestionType(qt)}
                                </span>
                              ))}
                            </div>
                          </div>

                          <div className="mt-4 flex items-center justify-between border-t border-[#EEF3E9] pt-3">
                            <span className="text-xs font-semibold text-[#4b6043]">
                              {challenge.best
                                ? `Best: ${challenge.best.score} pts`
                                : "No attempt yet"}
                            </span>
                            <Link
                              href="/challenge"
                              className="inline-flex min-h-10 items-center rounded-full bg-[#245A1F] px-4 py-1.5 text-xs font-bold text-white transition-colors active:scale-95 hover:bg-[#3F7A2E]"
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

              <hr className="border-[#EEF3E9]" />

              {/* SECTION 04: Weekly Standing & Leaderboard */}
              <section id="section-leaderboard" data-sr="up" className="scroll-mt-28 space-y-3 sm:space-y-4">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <div className="flex items-baseline gap-2.5">
                    <span className="text-xl font-extrabold tracking-tight text-[#3F7A2E] sm:text-3xl">
                      04
                    </span>
                    <h3 className="font-serif text-lg font-bold text-[#0F2E12] sm:text-2xl">
                      Weekly Standing
                    </h3>
                  </div>
                  <span className="text-[11px] text-[#606F49] sm:text-xs">
                    First weekly attempt counts
                  </span>
                </div>

                <LeaderboardTable
                  rows={data.weeklyLeaderboard}
                  weeklyRank={data.weeklyRank}
                />
              </section>

              <hr className="border-[#EEF3E9]" />

              {/* SECTION 05: Published Module Library */}
              <section id="section-library" data-sr="up" className="scroll-mt-28 space-y-3 sm:space-y-4">
                <div className="flex items-baseline justify-between gap-2">
                  <div className="flex items-baseline gap-2.5">
                    <span className="text-xl font-extrabold tracking-tight text-[#3F7A2E] sm:text-3xl">
                      05
                    </span>
                    <h3 className="font-serif text-lg font-bold text-[#0F2E12] sm:text-2xl">
                      Module Library
                    </h3>
                  </div>
                  <Link
                    href="/study"
                    className="shrink-0 text-xs font-bold text-[#245A1F] hover:underline"
                  >
                    Browse All →
                  </Link>
                </div>

                {data.libraryModules.length === 0 ? (
                  <div className="rounded-2xl border border-[#c7ddb5] bg-[#F8FAF6] p-4 text-xs text-[#4b6043] sm:p-5 sm:text-sm">
                    New psychology modules will appear here as soon as they are
                    published.
                  </div>
                ) : (
                  <div
                    data-sr-group=""
                    data-sr="up"
                    data-sr-stagger="75"
                    className="grid grid-cols-1 gap-3 md:grid-cols-2 sm:gap-4"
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
    <div className="sm:pb-14">
      <div className="h-32 bg-gradient-to-br from-[#0F2E12] via-[#18441B] to-[#4b6043] sm:h-48" />
      <div className="-mt-5 rounded-t-[26px] border-t border-[#ddead1] bg-white p-4 sm:mx-auto sm:-mt-12 sm:max-w-7xl sm:rounded-3xl sm:border sm:p-8">
        <div className="h-96 animate-pulse rounded-2xl bg-[#EEF3E9]" />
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
