"use client";

import React, { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Bell,
  BookOpen,
  Layers,
  LayoutGrid,
  Loader2,
  Moon,
  Search,
  Sun,
  Timer,
  Trophy,
} from "lucide-react";
import {
  notifyWorking,
  useOptimisticPathname,
} from "@/components/ui/NavigationFeedback";
import { PsychQuestLogoMark } from "@/components/ui/PsychQuestLogo";
import { STUDENT_NAV_TABS } from "@/lib/nav-data";
import type { Profile } from "@/types/db";
import { useTheme } from "./ThemeProvider";
import { UserMenu } from "./UserMenu";

function MobileTabIcon({
  name,
  loading,
}: {
  name: string;
  loading?: boolean;
}) {
  if (loading) {
    return (
      <Loader2
        className="h-[18px] w-[18px] animate-spin text-[#9BE086]"
        strokeWidth={2.1}
        aria-hidden="true"
      />
    );
  }
  const iconProps = {
    className: "h-[18px] w-[18px]",
    strokeWidth: 1.9,
    "aria-hidden": true as const,
  };
  switch (name) {
    case "Dashboard":
      return <LayoutGrid {...iconProps} />;
    case "Study":
      return <BookOpen {...iconProps} />;
    case "Practice":
      return <Layers {...iconProps} />;
    case "Challenges":
      return <Timer {...iconProps} />;
    default:
      return <Trophy {...iconProps} />;
  }
}

function MainNavThemeToggle() {
  const { dark, toggleDark } = useTheme();

  return (
    <button
      type="button"
      onClick={() => {
        const nextDark = !dark;
        toggleDark();
        notifyWorking(
          nextDark ? "Switched to dark mode" : "Switched to light mode",
          260,
        );
      }}
      aria-pressed={dark}
      title={dark ? "Switch to light mode" : "Switch to dark mode"}
      aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
      className={`inline-flex h-9 shrink-0 items-center justify-center gap-1.5 rounded-xl border px-2.5 text-xs font-semibold transition-all duration-150 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A9C78B] sm:h-10 sm:px-3 cursor-pointer ${
        dark
          ? "border-[#8BD97C]/35 bg-[#1B431E] text-[#E9F7E1] hover:bg-[#235427]"
          : "border-white/12 bg-white/[0.06] text-[#DCEBCA] hover:bg-white/12 hover:text-white"
      }`}
    >
      {dark ? (
        <Sun
          className="h-4 w-4 shrink-0 text-[#B4F0A7]"
          strokeWidth={2}
          aria-hidden="true"
        />
      ) : (
        <Moon
          className="h-4 w-4 shrink-0 text-[#CFE1B9]"
          strokeWidth={1.9}
          aria-hidden="true"
        />
      )}
      <span className="hidden lg:inline">{dark ? "Light" : "Dark"}</span>
    </button>
  );
}

function AppNavInner({
  pathname,
  profile,
  dueFlashcardsCount = 0,
  isPreviewMode = false,
}: {
  pathname: string;
  profile?: Profile | null;
  dueFlashcardsCount?: number;
  isPreviewMode?: boolean;
}) {
  const { effectivePathname, pendingPath } = useOptimisticPathname(pathname);
  const [hiddenOnPath, setHiddenOnPath] = useState<string | null>(null);
  const mobileNavShown = hiddenOnPath !== pathname;

  useEffect(() => {
    if (!profile || typeof window === "undefined") return;

    let lastY = window.scrollY || 0;
    let ticking = false;

    const updateNavVisibility = () => {
      ticking = false;
      const currentY = window.scrollY || 0;
      const vh = window.innerHeight || 1;
      const docH = document.documentElement.scrollHeight || 1;
      const delta = currentY - lastY;

      if (currentY < 72 || currentY + vh >= docH - 96) {
        setHiddenOnPath(null);
      } else if (delta < -6) {
        setHiddenOnPath(null);
      } else if (delta > 12 && currentY > 128) {
        setHiddenOnPath(pathname);
      }

      lastY = currentY;
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(updateNavVisibility);
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [profile, pathname]);

  return (
    <>
      {/* Mobile-First Top App Bar */}
      <header
        data-pq-header=""
        className="pq-mobile-header-enter sticky top-0 z-50 w-full max-w-full border-b border-white/10 bg-[#0F2E12] pt-[env(safe-area-inset-top)] text-white"
      >
        <div className="mx-auto flex min-h-14 w-full max-w-7xl items-center justify-between gap-2 px-3.5 py-1.5 sm:px-6 md:h-16 md:py-0 lg:px-8">
          {/* Brand Identity: Official PsychQuest Logo (with white rounded-square bg) + PSYCHQUEST */}
          <Link
            href={profile ? "/" : "/login"}
            className="group flex min-h-11 min-w-0 flex-1 items-center gap-2 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A9C78B] sm:flex-initial sm:gap-2.5"
          >
            <PsychQuestLogoMark size="sm" priority />
            <span className="min-w-0 leading-tight">
              <span className="block text-[13.5px] font-bold tracking-[0.04em] text-white sm:text-lg sm:tracking-[0.06em]">
                PSYCHQUEST
              </span>
              <span className="mt-0.5 block text-[8px] font-medium uppercase leading-tight tracking-[0.02em] text-[#B5C99A] sm:text-[9px] sm:tracking-[0.12em]">
                College of Arts &amp; Sciences
              </span>
            </span>
          </Link>

          {/* Desktop/Tablet Center Primary Tabs (md+): Dynamic active highlight + loading spinner */}
          {profile && (
            <nav
              aria-label="Primary"
              className="hidden h-16 items-center gap-4 md:flex lg:gap-6"
            >
              {STUDENT_NAV_TABS.map((tab) => {
                const active = tab.activeMatch(effectivePathname);
                const isLoadingTab =
                  pendingPath !== null &&
                  pendingPath !== pathname &&
                  tab.activeMatch(pendingPath);
                return (
                  <Link
                    key={tab.href}
                    href={tab.href}
                    aria-current={active ? "page" : undefined}
                    className={`relative flex h-full items-center gap-1.5 px-2 text-sm transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A9C78B] ${
                      active
                        ? "font-semibold text-white"
                        : "font-medium text-[#CFE1B9]/75 hover:text-white"
                    }`}
                  >
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-lg px-2 py-1 transition-colors duration-200 ${
                        active ? "bg-white/10" : ""
                      }`}
                    >
                      <span>{tab.name}</span>
                      {isLoadingTab && (
                        <Loader2
                          className="h-3.5 w-3.5 animate-spin text-[#9BE086]"
                          strokeWidth={2.2}
                          aria-hidden="true"
                        />
                      )}
                    </span>
                    <span
                      aria-hidden="true"
                      className={`absolute bottom-2 left-2 right-2 h-[2.5px] rounded-full bg-[#A9C78B] transition-all duration-200 ${
                        active ? "scale-x-100 opacity-100" : "scale-x-0 opacity-0"
                      }`}
                    />
                  </Link>
                );
              })}
            </nav>
          )}

          {/* Right Touch Controls (including Global Light / Dark Mode Toggle!) */}
          {profile ? (
            <div className="flex shrink-0 items-center gap-1 sm:gap-1.5">
              <MainNavThemeToggle />

              <Link
                href="/search"
                aria-label="Search modules and key terms"
                aria-current={effectivePathname === "/search" ? "page" : undefined}
                className={`flex h-9 w-9 items-center justify-center rounded-xl transition-colors duration-150 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A9C78B] sm:h-10 sm:w-10 ${
                  effectivePathname === "/search"
                    ? "bg-[#245A1F] text-white ring-1 ring-[#A9C78B]/50"
                    : "text-[#CFE1B9] hover:bg-white/8 hover:text-white"
                }`}
              >
                {pendingPath === "/search" && pathname !== "/search" ? (
                  <Loader2
                    className="h-[18px] w-[18px] animate-spin text-[#9BE086]"
                    strokeWidth={2}
                    aria-hidden="true"
                  />
                ) : (
                  <Search
                    className="h-[18px] w-[18px]"
                    strokeWidth={1.9}
                    aria-hidden="true"
                  />
                )}
              </Link>

              <Link
                href="/practice/flashcards"
                aria-label={
                  dueFlashcardsCount > 0
                    ? `${dueFlashcardsCount} due flashcards`
                    : "Flashcards"
                }
                aria-current={
                  effectivePathname === "/practice/flashcards"
                    ? "page"
                    : undefined
                }
                className={`relative flex h-9 w-9 items-center justify-center rounded-xl transition-colors duration-150 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A9C78B] sm:h-10 sm:w-10 ${
                  effectivePathname === "/practice/flashcards"
                    ? "bg-[#245A1F] text-white ring-1 ring-[#A9C78B]/50"
                    : "text-[#CFE1B9] hover:bg-white/8 hover:text-white"
                }`}
              >
                {pendingPath === "/practice/flashcards" &&
                pathname !== "/practice/flashcards" ? (
                  <Loader2
                    className="h-[18px] w-[18px] animate-spin text-[#9BE086]"
                    strokeWidth={2}
                    aria-hidden="true"
                  />
                ) : (
                  <Bell
                    className="h-[18px] w-[18px]"
                    strokeWidth={1.9}
                    aria-hidden="true"
                  />
                )}
                {dueFlashcardsCount > 0 && (
                  <span className="absolute right-0.5 top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#6E9A47] px-1 text-[9px] font-bold text-[#0F2E12] ring-2 ring-[#0F2E12] sm:right-1 sm:top-1">
                    {dueFlashcardsCount > 99 ? "99+" : dueFlashcardsCount}
                  </span>
                )}
              </Link>

              <UserMenu profile={profile} isPreviewMode={isPreviewMode} />
            </div>
          ) : (
            /* Guest Auth Header Actions (/login, /signup, /forgot-password, /reset-password) */
            <div className="flex shrink-0 items-center gap-1 sm:gap-2">
              <MainNavThemeToggle />

              <Link
                href="/login"
                aria-current={effectivePathname === "/login" ? "page" : undefined}
                className={`inline-flex min-h-9 items-center gap-1.5 rounded-xl px-2.5 py-1.5 text-xs font-semibold transition-colors sm:px-4 sm:text-sm ${
                  effectivePathname === "/login"
                    ? "bg-[#245A1F] text-white ring-1 ring-[#A9C78B]/40"
                    : "text-[#DCEBCA] hover:bg-white/8 hover:text-white"
                }`}
              >
                <span>Sign In</span>
                {pendingPath === "/login" && pathname !== "/login" && (
                  <Loader2
                    className="h-3.5 w-3.5 animate-spin"
                    strokeWidth={2}
                    aria-hidden="true"
                  />
                )}
              </Link>
              <Link
                href="/signup"
                aria-current={effectivePathname === "/signup" ? "page" : undefined}
                className={`inline-flex min-h-9 items-center gap-1.5 rounded-xl px-2.5 py-1.5 text-xs font-semibold transition-colors sm:px-4 sm:text-sm ${
                  effectivePathname === "/signup"
                    ? "bg-[#6E9A47] text-[#0F2E12]"
                    : "border border-white/15 bg-[#163B19] text-[#DCEBCA] hover:bg-[#245A1F] hover:text-white"
                }`}
              >
                <span>Register</span>
                {pendingPath === "/signup" && pathname !== "/signup" && (
                  <Loader2
                    className="h-3.5 w-3.5 animate-spin"
                    strokeWidth={2}
                    aria-hidden="true"
                  />
                )}
              </Link>
            </div>
          )}
        </div>

        {/* Preview-mode 1-tap screen switcher */}
        {isPreviewMode && (
          <div className="w-full max-w-full border-t border-white/10 bg-[#143517] px-3.5 py-1.5 text-[11px] text-[#CFE1B9] sm:px-4">
            <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2">
              <span className="min-w-0 font-medium text-[#A9C78B]">
                Preview mode: Student View
              </span>
              <div className="flex shrink-0 items-center gap-1.5">
                <Link
                  href="/login"
                  className="rounded-lg border border-white/12 bg-[#0F2E12]/70 px-2.5 py-0.5 font-semibold text-[#DCEBCA] transition-colors active:bg-[#245A1F] hover:bg-[#245A1F]"
                >
                  Sign In
                </Link>
                <Link
                  href="/signup"
                  className="rounded-lg bg-[#6E9A47] px-2.5 py-0.5 font-bold text-[#0F2E12] transition-colors active:bg-[#A9C78B] hover:bg-[#A9C78B]"
                >
                  Register
                </Link>
              </div>
            </div>
          </div>
        )}

        {/* Pattern 4 - Scroll Driven ("Progress follows scroll") */}
        <div
          aria-hidden="true"
          className="pointer-events-none h-[2px] w-full overflow-hidden bg-[#0B230E]"
        >
          <div
            data-sr-progress-bar=""
            className="h-full w-full bg-[#A9C78B]"
          />
        </div>
      </header>

      {/* Mobile-First Fixed Bottom Thumb-Zone Bar */}
      {profile && (
        <nav
          aria-label="Mobile primary navigation"
          data-nav-shown={mobileNavShown ? "true" : "false"}
          onFocusCapture={() => setHiddenOnPath(null)}
          className="pq-mobile-bottom-nav pq-mobile-bottom-nav-enter fixed inset-x-0 bottom-0 z-40 w-full max-w-full border-t border-white/10 bg-[#0F2E12]/98 pb-[env(safe-area-inset-bottom)] text-white backdrop-blur-md md:hidden"
        >
          <ul className="grid w-full grid-cols-5 px-1 py-1">
            {STUDENT_NAV_TABS.map((tab, index) => {
              const active = tab.activeMatch(effectivePathname);
              const isLoadingTab =
                pendingPath !== null &&
                pendingPath !== pathname &&
                tab.activeMatch(pendingPath);
              return (
                <li
                  key={tab.href}
                  style={
                    {
                      "--nav-delay": `${index * 40}ms`,
                    } as React.CSSProperties
                  }
                  className="pq-mobile-nav-item pq-mobile-nav-item-enter min-w-0"
                >
                  <Link
                    href={tab.href}
                    aria-current={active ? "page" : undefined}
                    className={`relative flex min-h-[54px] min-w-0 flex-col items-center justify-center gap-1 rounded-xl px-0.5 py-1 text-[10px] tracking-[-0.01em] transition-colors duration-200 active:scale-95 ${
                      active
                        ? "font-semibold text-white"
                        : "font-medium text-[#B5C99A]/85"
                    }`}
                  >
                    <span
                      className={`flex h-7 w-10 max-w-full items-center justify-center rounded-full transition-colors duration-200 ${
                        active
                          ? "bg-[#245A1F] text-white ring-1 ring-[#A9C78B]/45"
                          : "text-current"
                      }`}
                    >
                      <MobileTabIcon name={tab.name} loading={isLoadingTab} />
                    </span>
                    <span className="whitespace-nowrap leading-none">
                      {tab.name}
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      )}
    </>
  );
}

function AppNavWithPathname(props: {
  profile?: Profile | null;
  dueFlashcardsCount?: number;
  isPreviewMode?: boolean;
}) {
  const pathname = usePathname() || "/";
  return <AppNavInner pathname={pathname} {...props} />;
}

export function AppNav(props: {
  profile?: Profile | null;
  dueFlashcardsCount?: number;
  isPreviewMode?: boolean;
}) {
  return (
    <Suspense
      fallback={
        <AppNavInner
          pathname="/"
          profile={props.profile}
          dueFlashcardsCount={props.dueFlashcardsCount}
          isPreviewMode={props.isPreviewMode}
        />
      }
    >
      <AppNavWithPathname {...props} />
    </Suspense>
  );
}
