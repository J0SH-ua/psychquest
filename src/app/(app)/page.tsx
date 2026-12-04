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
      title: "Continue Reading",
      meta: `${data.continueReading.length} active`,
      href: "#section-reading",
      active: true,
    },
    {
      num: "02",
      title: "Flashcards & Practice",
      meta: `${data.dueFlashcards} due`,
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
      meta: data.weeklyRank ? `#${data.weeklyRank.rank}` : "Board",
      href: "#section-leaderboard",
      active: false,
    },
    {
      num: "05",
      title: "Module Library",
      meta: `${data.libraryModules.length} open`,
      href: "#section-library",
      active: false,
    },
  ];

  return (
    <div className="pb-10 sm:pb-16">
      {/* Dark Moss Hero Header Banner (mobile-first, modeled directly on 4.webp) */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#0F2E12] via-[#18441B] to-[#4b6043] pb-16 pt-6 text-white sm:pb-24 sm:pt-11">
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
          className="pointer-events-none absolute right-0 top-0 h-full w-auto opacity-15"
          fill="none"
        >
          <path d="M220 0L420 260H600V0H220Z" fill="#A9C78B" />
          <path d="M360 0L160 260H340L520 0H360Z" fill="#6E9A47" />
        </svg>

        <div className="relative mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            {/* Breadcrumb trail matching 4.webp */}
            <div className="flex flex-wrap items-center gap-1.5 text-[11px] sm:text-xs font-medium text-[#A9C78B]">
              <span>{data.profile.course || "BS Psychology"}</span>
              <span aria-hidden="true">›</span>
              <span className="text-[#DCEBCA]">Student Dashboard</span>
            </div>

            <h1 className="mt-2 font-serif text-2xl font-bold leading-tight tracking-tight text-white sm:mt-3 sm:text-4xl lg:text-[2.5rem]">
              Welcome back, {data.profile.display_name}:
            </h1>
            <p className="mt-1 text-sm sm:text-lg text-[#DCEBCA]/90">
              {data.profile.course || "College of Arts & Sciences"}
              {data.profile.year_level ? ` · Year ${data.profile.year_level}` : ""}
              {data.profile.section ? ` · Section ${data.profile.section}` : ""}
            </p>
          </div>

          <div className="hidden sm:block shrink-0">
            <HeroCrestMedallion />
          </div>
        </div>
      </section>

      {/* Overlapping Elevated Main Card Sheet (4.webp layout, mobile-first spacing) */}
      <div className="relative z-10 mx-auto -mt-10 max-w-7xl px-3.5 sm:-mt-14 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-[#ddead1] bg-[#FCFDFB] p-5 shadow-card sm:p-8 lg:p-11">
          {/* Top Spotlight Section */}
          <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12 lg:gap-8">
            <div data-sr="up" className="lg:col-span-7 space-y-4">
              <div className="flex flex-wrap items-center gap-2">
                <Badge tone="leaf">
                  {primaryReading ? "Continue Study" : "Student Overview"}
                </Badge>
                {data.weeklyRank && (
                  <Badge tone="sage">
                    Weekly Rank #{data.weeklyRank.rank} · {data.weeklyRank.score} pts
                  </Badge>
                )}
              </div>

              <h2 className="font-serif text-2xl sm:text-4xl lg:text-[2.6rem] font-bold leading-[1.15] text-[#0F2E12]">
                {primaryReading ? primaryReading.title : "PsychQuest Study Hub"}
              </h2>

              <p className="max-w-xl text-sm sm:text-base leading-relaxed text-[#4b6043]">
                {primaryReading ? (
                  <>
                    You have completed{" "}
                    <strong className="font-semibold text-[#245A1F]">
                      {primaryReading.percent}%
                    </strong>{" "}
                    of this module and have{" "}
                    <strong className="font-semibold text-[#245A1F]">
                      {data.dueFlashcards} flashcards
                    </strong>{" "}
                    ready in your spaced-repetition deck today.
                  </>
                ) : (
                  <>
                    Read published psychology modules, review auto-generated key-term
                    flashcards, and compete on weekly timed challenges.
                  </>
                )}
              </p>

              {/* Signature Forest Green Accent Rule from 4.webp */}
              <div className="h-1 w-14 rounded-full bg-[#3F7A2E]" />

              {/* Mobile-first 2x2 -> 4-col KPI summary cards */}
              <div
                data-sr-group=""
                data-sr="up"
                data-sr-stagger="90"
                className="grid grid-cols-2 gap-2.5 pt-1 sm:grid-cols-4 sm:gap-3"
              >
                <Link
                  href="/study"
                  data-sr-item=""
                  className="rounded-2xl border border-[#c7ddb5] bg-[#F4F7F1] p-3 transition-colors hover:border-[#6E9A47] hover:bg-[#ddead1]/65"
                >
                  <p className="text-[10px] font-bold uppercase tracking-wider text-[#606F49]">
                    Reading
                  </p>
                  <p className="mt-0.5 font-serif text-xl sm:text-2xl font-bold text-[#0F2E12]">
                    {data.continueReading.length}
                  </p>
                  <p className="text-[11px] font-medium text-[#3F7A2E]">
                    In progress
                  </p>
                </Link>

                <Link
                  href="/practice/flashcards"
                  data-sr-item=""
                  className="rounded-2xl border border-[#c7ddb5] bg-[#F4F7F1] p-3 transition-colors hover:border-[#6E9A47] hover:bg-[#ddead1]/65"
                >
                  <p className="text-[10px] font-bold uppercase tracking-wider text-[#606F49]">
                    Due Cards
                  </p>
                  <p className="mt-0.5 font-serif text-xl sm:text-2xl font-bold text-[#245A1F]">
                    {data.dueFlashcards}
                  </p>
                  <p className="text-[11px] font-medium text-[#3F7A2E]">
                    Review deck
                  </p>
                </Link>

                <Link
                  href="/challenge/leaderboard"
                  data-sr-item=""
                  className="rounded-2xl border border-[#c7ddb5] bg-[#F4F7F1] p-3 transition-colors hover:border-[#6E9A47] hover:bg-[#ddead1]/65"
                >
                  <p className="text-[10px] font-bold uppercase tracking-wider text-[#606F49]">
                    Weekly Rank
                  </p>
                  <p className="mt-0.5 font-serif text-xl sm:text-2xl font-bold text-[#0F2E12]">
                    {data.weeklyRank ? `#${data.weeklyRank.rank}` : "—"}
                  </p>
                  <p className="text-[11px] font-medium text-[#3F7A2E]">
                    {data.weeklyRank ? `${data.weeklyRank.score} pts` : "Unranked"}
                  </p>
                </Link>

                <Link
                  href="/challenge"
                  data-sr-item=""
                  className="rounded-2xl border border-[#c7ddb5] bg-[#F4F7F1] p-3 transition-colors hover:border-[#6E9A47] hover:bg-[#ddead1]/65"
                >
                  <p className="text-[10px] font-bold uppercase tracking-wider text-[#606F49]">
                    Challenges
                  </p>
                  <p className="mt-0.5 font-serif text-xl sm:text-2xl font-bold text-[#0F2E12]">
                    {data.challenges.length}
                  </p>
                  <p className="text-[11px] font-medium text-[#3F7A2E]">
                    Active now
                  </p>
                </Link>
              </div>

              {/* Mobile-first full-width -> inline action buttons */}
              <div className="flex flex-col gap-2.5 pt-2 sm:flex-row sm:items-center sm:gap-3">
                <Link
                  href={primaryHref}
                  className="inline-flex min-h-12 sm:min-h-11 items-center justify-center gap-2 rounded-full bg-[#245A1F] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#3F7A2E]"
                >
                  <span>
                    {primaryReading ? "Resume Module" : "Open Study Library"}
                  </span>
                  <span aria-hidden="true">→</span>
                </Link>
                <Link
                  href="/practice/flashcards"
                  className="inline-flex min-h-12 sm:min-h-11 items-center justify-center gap-2 rounded-full border-2 border-[#3F7A2E] px-6 py-2.5 text-sm font-semibold text-[#245A1F] transition-colors hover:bg-[#245A1F] hover:text-white"
                >
                  <span>Due Flashcards ({data.dueFlashcards})</span>
                </Link>
              </div>
            </div>

            <div data-sr="right" className="lg:col-span-5">
              <StudyHeroIllustration />
            </div>
          </div>

          <hr className="my-7 sm:my-9 border-[#ddead1]" />

          {/* Mobile-First Quick Section Bar (< lg) so mobile users don't scroll past a tall sidebar first */}
          <div className="mb-6 space-y-3 lg:hidden">
            <div className="flex items-center justify-between rounded-2xl border border-[#c7ddb5] bg-[#F4F7F1] px-4 py-3">
              <span className="text-xs font-bold text-[#0F2E12]">Your progress</span>
              <div className="mx-3 h-2 flex-1 overflow-hidden rounded-full bg-[#ddead1]">
                <div
                  className="h-full rounded-full bg-[#3F7A2E]"
                  style={{ width: `${overallProgress}%` }}
                />
              </div>
              <span className="text-xs font-semibold text-[#4b6043]">
                {overallProgress}%
              </span>
            </div>

            <div className="flex items-center gap-2 overflow-x-auto pb-1">
              {directoryItems.map((item) => (
                <a
                  key={item.num}
                  href={item.href}
                  className={`shrink-0 rounded-full px-3.5 py-2 text-xs font-semibold transition-colors ${
                    item.active
                      ? "bg-[#0F2E12] text-white"
                      : "border border-[#c7ddb5] bg-white text-[#245A1F]"
                  }`}
                >
                  {item.num} {item.title}
                </a>
              ))}
            </div>
          </div>

          {/* Two-Column Workspace (4.webp Left "In this..." Floating Card + Right Search & Numbered Sections) */}
          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
            {/* LEFT COLUMN (Desktop lg+): Floating "In this dashboard" Card matching 4.webp */}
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

            {/* RIGHT COLUMN: Search Bar + Numbered Sections 01–05 */}
            <div className="space-y-8 sm:space-y-10 lg:col-span-8">
              {/* Find a topic or term Search Bar (4.webp exact match, mobile-first 16px input) */}
              <div data-sr="up">
                <label
                  htmlFor="dashboard-search"
                  className="block text-sm font-bold text-[#0F2E12]"
                >
                  Find a topic or term
                </label>
                <form
                  action="/search"
                  method="get"
                  className="mt-2 flex min-h-12 items-center gap-2 rounded-full border border-[#C2D5AA] bg-white px-4 py-1.5 shadow-xs transition-all focus-within:border-[#3F7A2E] focus-within:ring-2 focus-within:ring-[#A9C78B]/50"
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
                    placeholder="Search modules, topics, or key terms..."
                    className="w-full bg-transparent py-1.5 text-base sm:text-sm text-[#0F2E12] placeholder:text-[#728359] focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="shrink-0 rounded-full bg-[#245A1F] px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-[#3F7A2E] cursor-pointer"
                  >
                    Search
                  </button>
                </form>
              </div>

              {/* SECTION 01: Continue Reading */}
              <section id="section-reading" data-sr="up" className="scroll-mt-20 space-y-4">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <div className="flex items-baseline gap-3">
                    <span className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#3F7A2E]">
                      01
                    </span>
                    <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#0F2E12]">
                      Continue Reading
                    </h3>
                  </div>
                  <Link
                    href="/study"
                    className="text-xs font-bold text-[#245A1F] hover:underline"
                  >
                    Study Library →
                  </Link>
                </div>

                {data.continueReading.length === 0 ? (
                  <div className="rounded-2xl border border-[#c7ddb5] bg-[#F8FAF6] p-5 text-sm text-[#4b6043]">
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
                    data-sr-stagger="100"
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
                          className="group flex flex-col justify-between gap-4 rounded-2xl border border-[#ddead1] bg-white p-4 sm:p-5 shadow-news sm:flex-row sm:items-center"
                        >
                          <div className="flex items-center gap-3.5 sm:gap-4">
                            <ProgressRing percent={mod.percent} size={48} />
                            <div>
                              <h4 className="font-serif text-base sm:text-lg font-bold text-[#0F2E12] group-hover:text-[#245A1F]">
                                <Link href={href}>{mod.title}</Link>
                              </h4>
                              <div className="mt-1.5 flex items-center gap-2.5">
                                <div className="h-1.5 w-28 sm:w-40 overflow-hidden rounded-full bg-[#ddead1]">
                                  <div
                                    className="h-full rounded-full bg-[#3F7A2E]"
                                    style={{ width: `${mod.percent}%` }}
                                  />
                                </div>
                                <span className="text-xs font-medium text-[#606F49]">
                                  {mod.percent}% complete
                                </span>
                              </div>
                            </div>
                          </div>

                          <Link
                            href={href}
                            className="inline-flex min-h-10 items-center justify-center gap-1.5 rounded-full border border-[#3F7A2E] bg-[#F8FAF6] px-4 py-2 text-xs font-bold text-[#245A1F] transition-colors hover:bg-[#245A1F] hover:text-white"
                          >
                            <span>Continue</span>
                            <span aria-hidden="true">→</span>
                          </Link>
                        </div>
                      );
                    })}
                  </div>
                )}
              </section>

              <hr className="border-[#EEF3E9]" />

              {/* SECTION 02: Flashcards & Practice Mastery */}
              <section id="section-practice" data-sr="up" className="scroll-mt-20 space-y-5">
                <div className="grid grid-cols-1 items-center gap-5 sm:grid-cols-12">
                  <div className="sm:col-span-7 space-y-2">
                    <div className="flex items-baseline gap-3">
                      <span className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#3F7A2E]">
                        02
                      </span>
                      <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#0F2E12]">
                        Flashcards &amp; Practice Mastery
                      </h3>
                    </div>
                    <p className="text-sm leading-relaxed text-[#4b6043]">
                      Bolded key terms from published modules automatically populate
                      your Leitner spaced-repetition deck and targeted weak-spot drills.
                    </p>
                  </div>

                  <div className="hidden sm:flex sm:col-span-5 sm:justify-end">
                    <MasteryGearsIllustration />
                  </div>
                </div>

                <div
                  data-sr-group=""
                  data-sr="up"
                  data-sr-stagger="110"
                  className="grid grid-cols-1 gap-3.5 sm:grid-cols-3"
                >
                  <Link
                    href="/practice/flashcards"
                    data-sr-item=""
                    className="group flex flex-col justify-between rounded-2xl border border-[#b3cf99] bg-gradient-to-br from-[#ddead1]/80 to-white p-4 sm:p-5 shadow-news"
                  >
                    <div>
                      <Badge tone="moss">{data.dueFlashcards} Due Now</Badge>
                      <h4 className="mt-3 font-serif text-lg font-bold text-[#0F2E12]">
                        Leitner Flashcards
                      </h4>
                      <p className="mt-1 text-xs leading-relaxed text-[#4b6043]">
                        Review due key terms and advance mastered definitions across
                        5 Leitner boxes.
                      </p>
                    </div>
                    <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-[#245A1F]">
                      Open Flashcards →
                    </span>
                  </Link>

                  <Link
                    href="/practice"
                    data-sr-item=""
                    className="group flex flex-col justify-between rounded-2xl border border-[#ddead1] bg-white p-4 sm:p-5 shadow-news"
                  >
                    <div>
                      <Badge tone="leaf">Untimed Quiz</Badge>
                      <h4 className="mt-3 font-serif text-lg font-bold text-[#0F2E12]">
                        Custom Practice
                      </h4>
                      <p className="mt-1 text-xs leading-relaxed text-[#4b6043]">
                        Build a custom quiz with multiple choice, identification,
                        and true/false questions.
                      </p>
                    </div>
                    <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-[#245A1F]">
                      Start Practice →
                    </span>
                  </Link>

                  <Link
                    href="/practice/weak-spots"
                    data-sr-item=""
                    className="group flex flex-col justify-between rounded-2xl border border-[#ddead1] bg-white p-4 sm:p-5 shadow-news"
                  >
                    <div>
                      <Badge tone="sage">Adaptive</Badge>
                      <h4 className="mt-3 font-serif text-lg font-bold text-[#0F2E12]">
                        Weak Spots
                      </h4>
                      <p className="mt-1 text-xs leading-relaxed text-[#4b6043]">
                        Focus specifically on the terms and questions you missed in
                        past quizzes.
                      </p>
                    </div>
                    <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-[#245A1F]">
                      Drill Weak Spots →
                    </span>
                  </Link>
                </div>
              </section>

              <hr className="border-[#EEF3E9]" />

              {/* SECTION 03: Active Timed Challenges */}
              <section id="section-challenges" data-sr="up" className="scroll-mt-20 space-y-4">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <div className="flex items-baseline gap-3">
                    <span className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#3F7A2E]">
                      03
                    </span>
                    <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#0F2E12]">
                      Active Timed Challenges
                    </h3>
                  </div>
                  <Link
                    href="/challenge"
                    className="text-xs font-bold text-[#245A1F] hover:underline"
                  >
                    All Challenges →
                  </Link>
                </div>

                {data.challenges.length === 0 ? (
                  <div className="rounded-2xl border border-[#c7ddb5] bg-[#F8FAF6] p-5 text-sm text-[#4b6043]">
                    No timed challenges are open right now. Check back soon!
                  </div>
                ) : (
                  <div
                    data-sr-group=""
                    data-sr="up"
                    data-sr-stagger="110"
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
                          className="flex flex-col justify-between rounded-2xl border border-[#ddead1] bg-white p-4 sm:p-5 shadow-news"
                        >
                          <div>
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <Badge tone={challenge.playedThisWeek ? "sage" : "moss"}>
                                {challenge.playedThisWeek
                                  ? "Counted This Week"
                                  : "Weekly Ranked"}
                              </Badge>
                              <span className="text-xs font-bold text-[#4b6043]">
                                {challenge.question_count} Qs · {minutes} min
                              </span>
                            </div>

                            <h4 className="mt-3 font-serif text-lg font-bold text-[#0F2E12]">
                              {challenge.title}
                            </h4>
                            {challenge.description && (
                              <p className="mt-1.5 text-xs leading-relaxed text-[#606F49]">
                                {challenge.description}
                              </p>
                            )}

                            <div className="mt-3 flex flex-wrap gap-1.5">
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

                          <div className="mt-5 flex items-center justify-between border-t border-[#EEF3E9] pt-3.5">
                            <span className="text-xs font-semibold text-[#4b6043]">
                              {challenge.best
                                ? `Best: ${challenge.best.score} pts`
                                : "No attempt yet"}
                            </span>
                            <Link
                              href="/challenge"
                              className="inline-flex min-h-9 items-center rounded-full bg-[#245A1F] px-4 py-1.5 text-xs font-bold text-white transition-colors hover:bg-[#3F7A2E]"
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
              <section id="section-leaderboard" data-sr="up" className="scroll-mt-20 space-y-4">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <div className="flex items-baseline gap-3">
                    <span className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#3F7A2E]">
                      04
                    </span>
                    <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#0F2E12]">
                      This Week&apos;s Standing
                    </h3>
                  </div>
                  <span className="text-xs text-[#606F49]">
                    First qualifying challenge attempt counts weekly
                  </span>
                </div>

                <LeaderboardTable
                  rows={data.weeklyLeaderboard}
                  weeklyRank={data.weeklyRank}
                />
              </section>

              <hr className="border-[#EEF3E9]" />

              {/* SECTION 05: Published Module Library */}
              <section id="section-library" data-sr="up" className="scroll-mt-20 space-y-4">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <div className="flex items-baseline gap-3">
                    <span className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#3F7A2E]">
                      05
                    </span>
                    <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#0F2E12]">
                      Published Module Library
                    </h3>
                  </div>
                  <Link
                    href="/study"
                    className="text-xs font-bold text-[#245A1F] hover:underline"
                  >
                    Browse All →
                  </Link>
                </div>

                {data.libraryModules.length === 0 ? (
                  <div className="rounded-2xl border border-[#c7ddb5] bg-[#F8FAF6] p-5 text-sm text-[#4b6043]">
                    New psychology modules will appear here as soon as they are
                    published.
                  </div>
                ) : (
                  <div
                    data-sr-group=""
                    data-sr="up"
                    data-sr-stagger="110"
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
      <div className="h-44 sm:h-52 bg-gradient-to-br from-[#0F2E12] via-[#18441B] to-[#4b6043]" />
      <div className="mx-auto -mt-10 sm:-mt-14 max-w-7xl px-3.5 sm:px-6 lg:px-8">
        <div className="h-[520px] animate-pulse rounded-3xl border border-[#ddead1] bg-white p-6" />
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
