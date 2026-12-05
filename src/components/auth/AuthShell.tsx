import React from "react";
import Link from "next/link";
import { BookOpen, ChevronRight, Layers, ShieldCheck, Timer } from "lucide-react";
import { HeroCrestMedallion } from "@/components/module/DashboardIllustrations";
import { AnimatedContentSwap, BlurText } from "@/components/ui/MotionPrimitives";
import {
  PsychQuestAuthIntro,
  PsychQuestLogoMark,
} from "@/components/ui/PsychQuestLogo";

export function AuthShell({
  activeTab,
  heading,
  subheading,
  nextPath,
  children,
}: {
  activeTab?: "login" | "signup" | "recovery";
  heading: string;
  subheading: string;
  nextPath?: string;
  children: React.ReactNode;
}) {
  const loginHref = nextPath
    ? `/login?next=${encodeURIComponent(nextPath)}`
    : "/login";
  const signupHref = nextPath
    ? `/signup?next=${encodeURIComponent(nextPath)}`
    : "/signup";

  return (
    <div className="w-full max-w-full overflow-x-clip sm:pb-12">
      {/* Smooth initial web login logo reveal (runs once per session, instant skip on click/key) */}
      {activeTab === "login" && <PsychQuestAuthIntro />}

      {/* Mobile-First Compact Deep Moss Header with Pattern 6 - Parallax backdrop */}
      <section className="relative overflow-hidden bg-[#0F2E12] px-4 pb-10 pt-5 text-white sm:px-6 sm:pb-18 sm:pt-9 lg:px-8">
        <div
          aria-hidden="true"
          data-sr-parallax="0.26"
          className="pointer-events-none absolute -inset-y-8 inset-x-0"
          style={{
            backgroundImage:
              "radial-gradient(circle at 82% 30%, rgba(169,199,139,0.16) 0%, transparent 45%), linear-gradient(135deg, #0F2E12 0%, #163B19 58%, #245A1F 100%)",
          }}
        />

        <div className="relative mx-auto flex max-w-5xl items-center justify-between gap-4">
          <div className="min-w-0 max-w-xl">
            <div className="flex flex-wrap items-center gap-1 text-[11px] font-medium text-[#A9C78B] sm:text-xs">
              <span>College of Arts &amp; Sciences</span>
              <ChevronRight className="h-3.5 w-3.5 opacity-75" strokeWidth={2} aria-hidden="true" />
              <span className="text-[#DCEBCA]">Student Access</span>
            </div>

            <div className="mt-2 flex items-center gap-3">
              <div className="sm:hidden">
                <PsychQuestLogoMark size="md" mode="reveal" priority />
              </div>
              <BlurText
                as="h1"
                text={heading}
                triggerKey={activeTab ?? heading}
                className="text-2xl font-bold text-white sm:text-3xl"
              />
            </div>

            <p className="mt-1.5 text-xs leading-relaxed text-[#CFE1B9]/90 sm:text-sm">
              {subheading}
            </p>
          </div>

          <div className="hidden shrink-0 sm:block">
            <HeroCrestMedallion />
          </div>
        </div>
      </section>

      {/* Mobile-First Full-Bleed Bottom Sheet -> sm Centered Card -> lg Two-Column Split */}
      <div className="relative z-10 -mt-5 w-full max-w-full sm:mx-auto sm:-mt-10 sm:max-w-lg sm:px-6 lg:max-w-5xl lg:px-8">
        <div
          data-sr="up"
          className="min-w-0 w-full max-w-full overflow-hidden rounded-t-[26px] border-t border-[#ddead1] bg-white shadow-sheet sm:rounded-3xl sm:border sm:shadow-card lg:grid lg:grid-cols-12"
        >
          {/* Left Institutional Highlights Panel (Desktop lg+) */}
          <aside className="hidden min-w-0 flex-col justify-between bg-[#0F2E12] p-8 text-white lg:col-span-5 lg:flex">
            <div className="space-y-6">
              <div>
                <div className="flex items-center gap-3">
                  <PsychQuestLogoMark size="md" mode="reveal" />
                  <span className="inline-flex items-center rounded-full border border-white/10 bg-[#163B19] px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#A9C78B]">
                    PsychQuest Academic Hub
                  </span>
                </div>
                <h2 className="mt-4 text-2xl font-bold text-white">
                  Read, Practice, and Master Core Psychology.
                </h2>
              </div>

              <ul className="space-y-4 text-sm text-[#CFE1B9]">
                <li className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-[#163B19] text-[#A9C78B]">
                    <BookOpen className="h-4 w-4" strokeWidth={1.9} aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-semibold text-white">Curated Course Modules</p>
                    <p className="mt-0.5 text-xs leading-relaxed text-[#B5C99A]">
                      Structured psychology readings with automatic section progress
                      and key-term glossaries.
                    </p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-[#163B19] text-[#A9C78B]">
                    <Layers className="h-4 w-4" strokeWidth={1.9} aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-semibold text-white">Leitner Spaced Repetition</p>
                    <p className="mt-0.5 text-xs leading-relaxed text-[#B5C99A]">
                      Every bolded key term feeds into your 5-box flashcard deck and
                      weak-spot drills.
                    </p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-[#163B19] text-[#A9C78B]">
                    <Timer className="h-4 w-4" strokeWidth={1.9} aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-semibold text-white">Weekly Timed Sprints</p>
                    <p className="mt-0.5 text-xs leading-relaxed text-[#B5C99A]">
                      Test accuracy and recall speed on the department leaderboard.
                    </p>
                  </div>
                </li>
              </ul>
            </div>

            <div className="rounded-2xl border border-white/10 bg-[#153818] p-4 text-xs text-[#B5C99A]">
              <p className="inline-flex items-center gap-1.5 font-semibold text-[#DCEBCA]">
                <ShieldCheck className="h-4 w-4 text-[#A9C78B]" strokeWidth={2} aria-hidden="true" />
                <span>University Account Security</span>
              </p>
              <p className="mt-1 leading-relaxed">
                Sign in with either your unique username or registered email address.
              </p>
            </div>
          </aside>

          {/* Right Form Container (Mobile-First Primary View) */}
          <div className="min-w-0 px-4 pb-8 pt-5 sm:p-8 lg:col-span-7 lg:p-10">
            {(activeTab === "login" || activeTab === "signup") && (
              <div
                role="tablist"
                aria-label="Authentication mode"
                className="relative mb-6 grid grid-cols-2 gap-1 rounded-xl border border-[#ddead1] bg-[#EEF3E9] p-1"
              >
                {/* Gliding active tab indicator */}
                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute bottom-1 top-1 w-[calc(50%-0.25rem)] rounded-lg bg-white shadow-2xs transition-transform duration-260 ease-[var(--pq-ease-out)] ${
                    activeTab === "signup"
                      ? "translate-x-[calc(100%+0.25rem)] left-1"
                      : "translate-x-0 left-1"
                  }`}
                />
                <Link
                  href={loginHref}
                  role="tab"
                  aria-selected={activeTab === "login"}
                  className={`relative z-10 flex min-h-10 min-w-0 items-center justify-center rounded-lg text-sm font-semibold transition-colors duration-200 ${
                    activeTab === "login"
                      ? "text-[#0F2E12]"
                      : "text-[#4b6043] hover:text-[#0F2E12]"
                  }`}
                >
                  Sign In
                </Link>
                <Link
                  href={signupHref}
                  role="tab"
                  aria-selected={activeTab === "signup"}
                  className={`relative z-10 flex min-h-10 min-w-0 items-center justify-center rounded-lg text-sm font-semibold transition-colors duration-200 ${
                    activeTab === "signup"
                      ? "text-[#0F2E12]"
                      : "text-[#4b6043] hover:text-[#0F2E12]"
                  }`}
                >
                  Register
                </Link>
              </div>
            )}

            <AnimatedContentSwap
              swapKey={activeTab ?? heading}
              direction={activeTab === "signup" ? "forward" : "fade"}
            >
              {children}
            </AnimatedContentSwap>
          </div>
        </div>
      </div>
    </div>
  );
}
