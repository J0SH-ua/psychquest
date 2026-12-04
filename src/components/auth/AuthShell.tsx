import React from "react";
import Link from "next/link";
import { HeroCrestMedallion } from "@/components/module/DashboardIllustrations";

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
    <div className="pb-12 sm:pb-16">
      {/* Dark Moss Hero Header Banner matching 4.webp */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#0F2E12] via-[#18441B] to-[#4b6043] pb-14 pt-6 text-white sm:pb-22 sm:pt-10">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage:
              "radial-gradient(circle at 82% 30%, rgba(169,199,139,0.22) 0%, transparent 45%), linear-gradient(128deg, rgba(15,46,18,0.68) 0%, rgba(36,90,31,0.26) 54%, rgba(151,169,124,0.2) 100%)",
          }}
        />
        <svg
          aria-hidden="true"
          viewBox="0 0 600 240"
          className="pointer-events-none absolute right-0 top-0 h-full w-auto opacity-15"
          fill="none"
        >
          <path d="M240 0L430 240H600V0H240Z" fill="#A9C78B" />
          <path d="M370 0L180 240H350L530 0H370Z" fill="#6E9A47" />
        </svg>

        <div className="relative mx-auto flex max-w-5xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <div className="max-w-xl">
            <div className="flex flex-wrap items-center gap-1.5 text-[11px] sm:text-xs font-medium text-[#A9C78B]">
              <span>College of Arts &amp; Sciences</span>
              <span aria-hidden="true">›</span>
              <span className="text-[#DCEBCA]">Student Portal Access</span>
            </div>

            <h1 className="mt-2 font-serif text-2xl font-bold leading-tight tracking-tight text-white sm:mt-2.5 sm:text-4xl">
              {heading}
            </h1>
            <p className="mt-1 text-sm sm:text-base text-[#DCEBCA]/90">
              {subheading}
            </p>
          </div>

          <div className="hidden sm:block shrink-0">
            <HeroCrestMedallion />
          </div>
        </div>
      </section>

      {/* Overlapping Elevated Rounded Sheet (mobile-first single column -> lg split card) */}
      <div className="relative z-10 mx-auto -mt-8 max-w-5xl px-3.5 sm:-mt-12 sm:px-6 lg:px-8">
        <div
          data-sr="up"
          className="overflow-hidden rounded-3xl border border-[#ddead1] bg-[#FCFDFB] shadow-card lg:grid lg:grid-cols-12"
        >
          {/* Left Institutional Highlights Panel (Desktop lg+) */}
          <aside className="hidden flex-col justify-between bg-[#0F2E12] p-8 text-white lg:col-span-5 lg:flex">
            <div className="space-y-6">
              <div>
                <span className="inline-block rounded-full border border-[#4b6043] bg-[#173D1A] px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#A9C78B]">
                  PsychQuest Academic Hub
                </span>
                <h2 className="mt-4 font-serif text-2xl font-bold leading-snug text-white">
                  Read, Practice, and Master Core Psychology.
                </h2>
                <div className="mt-3 h-1 w-12 rounded-full bg-[#6E9A47]" />
              </div>

              <ul className="space-y-4 text-sm text-[#CFE1B9]">
                <li className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-[#245A1F] text-xs font-bold text-[#A9C78B]">
                    01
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
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-[#245A1F] text-xs font-bold text-[#A9C78B]">
                    02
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
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-[#245A1F] text-xs font-bold text-[#A9C78B]">
                    03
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

            <div className="rounded-2xl border border-[#245A1F] bg-[#153918]/80 p-4 text-xs text-[#B5C99A]">
              <p className="font-semibold text-[#DCEBCA]">
                University Account Security
              </p>
              <p className="mt-1 leading-relaxed">
                Sign in with either your unique username or registered email address.
              </p>
            </div>
          </aside>

          {/* Right Form Container (Mobile-First Primary View) */}
          <div className="p-5 sm:p-8 lg:col-span-7 lg:p-10">
            {/* Mobile-First Segmented Sign In / Register Switcher */}
            {(activeTab === "login" || activeTab === "signup") && (
              <div
                role="tablist"
                aria-label="Authentication mode"
                className="mb-6 grid grid-cols-2 rounded-2xl border border-[#c7ddb5] bg-[#EEF3E9] p-1"
              >
                <Link
                  href={loginHref}
                  role="tab"
                  aria-selected={activeTab === "login"}
                  className={`flex min-h-11 items-center justify-center rounded-xl text-sm font-bold transition-all ${
                    activeTab === "login"
                      ? "bg-[#0F2E12] text-white shadow-xs"
                      : "text-[#4b6043] hover:text-[#0F2E12]"
                  }`}
                >
                  Sign In / Log In
                </Link>
                <Link
                  href={signupHref}
                  role="tab"
                  aria-selected={activeTab === "signup"}
                  className={`flex min-h-11 items-center justify-center rounded-xl text-sm font-bold transition-all ${
                    activeTab === "signup"
                      ? "bg-[#0F2E12] text-white shadow-xs"
                      : "text-[#4b6043] hover:text-[#0F2E12]"
                  }`}
                >
                  Register
                </Link>
              </div>
            )}

            {children}
          </div>
        </div>
      </div>
    </div>
  );
}
