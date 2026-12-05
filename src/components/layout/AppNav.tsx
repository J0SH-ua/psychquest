"use client";

import React, { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Bell,
  BookOpen,
  Brain,
  Layers,
  LayoutGrid,
  Search,
  Timer,
  Trophy,
} from "lucide-react";
import { STUDENT_NAV_TABS } from "@/lib/nav-data";
import type { Profile } from "@/types/db";
import { UserMenu } from "./UserMenu";

function MobileTabIcon({ name }: { name: string }) {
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
      {/* Mobile-First Top App Bar (Deep Moss #0F2E12 with low-contrast dark border; full un-ellipsed brand text on mobile) */}
      <header
        data-pq-header=""
        className="pq-mobile-header-enter sticky top-0 z-50 w-full max-w-full border-b border-white/10 bg-[#0F2E12] pt-[env(safe-area-inset-top)] text-white"
      >
        <div className="mx-auto flex min-h-14 w-full max-w-7xl items-center justify-between gap-2 px-3.5 py-1.5 sm:px-6 md:h-16 md:py-0 lg:px-8">
          {/* Brand Identity: Flat Lucide Brain + PSYCHQUEST + College of Arts & Sciences (full text shown on mobile) */}
          <Link
            href={profile ? "/" : "/login"}
            className="flex min-h-11 min-w-0 flex-1 items-center gap-2 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A9C78B] sm:flex-initial sm:gap-2.5"
          >
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-[#163B19] text-[#DCEBCA] sm:h-9 sm:w-9">
              <Brain className="h-4 w-4 sm:h-5 sm:w-5" strokeWidth={1.85} aria-hidden="true" />
            </span>
            <span className="min-w-0 leading-tight">
              <span className="block text-[13.5px] font-bold tracking-[0.04em] text-white sm:text-lg sm:tracking-[0.06em]">
                PSYCHQUEST
              </span>
              <span className="mt-0.5 block text-[8px] font-medium uppercase leading-tight tracking-[0.02em] text-[#B5C99A] sm:text-[9px] sm:tracking-[0.12em]">
                College of Arts &amp; Sciences
              </span>
            </span>
          </Link>

          {/* Desktop/Tablet Center Primary Tabs (md+): ONLY the 5 main student tabs */}
          {profile && (
            <nav
              aria-label="Primary"
              className="hidden h-16 items-center gap-5 md:flex lg:gap-7"
            >
              {STUDENT_NAV_TABS.map((tab) => {
                const active = tab.activeMatch(pathname);
                return (
                  <Link
                    key={tab.href}
                    href={tab.href}
                    aria-current={active ? "page" : undefined}
                    className={`relative flex h-full items-center px-1 text-sm transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A9C78B] ${
                      active
                        ? "font-semibold text-white"
                        : "font-medium text-[#CFE1B9]/75 hover:text-white"
                    }`}
                  >
                    <span>{tab.name}</span>
                    <span
                      aria-hidden="true"
                      className={`absolute bottom-2.5 left-0 right-0 h-[2px] rounded-full bg-[#A9C78B] transition-all duration-200 ${
                        active ? "scale-x-100 opacity-100" : "scale-x-0 opacity-0"
                      }`}
                    />
                  </Link>
                );
              })}
            </nav>
          )}

          {/* Right Touch Controls */}
          {profile ? (
            <div className="flex shrink-0 items-center gap-0.5 sm:gap-1.5">
              <Link
                href="/search"
                aria-label="Search modules and key terms"
                className={`flex h-9 w-9 items-center justify-center rounded-xl transition-colors duration-150 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A9C78B] sm:h-10 sm:w-10 ${
                  pathname === "/search"
                    ? "bg-[#163B19] text-white"
                    : "text-[#CFE1B9] hover:bg-white/8 hover:text-white"
                }`}
              >
                <Search className="h-[18px] w-[18px]" strokeWidth={1.9} aria-hidden="true" />
              </Link>

              <Link
                href="/practice/flashcards"
                aria-label={
                  dueFlashcardsCount > 0
                    ? `${dueFlashcardsCount} due flashcards`
                    : "Flashcards"
                }
                className="relative flex h-9 w-9 items-center justify-center rounded-xl text-[#CFE1B9] transition-colors duration-150 active:scale-95 hover:bg-white/8 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A9C78B] sm:h-10 sm:w-10"
              >
                <Bell className="h-[18px] w-[18px]" strokeWidth={1.9} aria-hidden="true" />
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
              <Link
                href="/login"
                className={`inline-flex min-h-9 items-center rounded-xl px-2.5 py-1.5 text-xs font-semibold transition-colors sm:px-4 sm:text-sm ${
                  pathname === "/login"
                    ? "bg-[#1B461B] text-white"
                    : "text-[#DCEBCA] hover:bg-white/8 hover:text-white"
                }`}
              >
                Sign In
              </Link>
              <Link
                href="/signup"
                className={`inline-flex min-h-9 items-center rounded-xl px-2.5 py-1.5 text-xs font-semibold transition-colors sm:px-4 sm:text-sm ${
                  pathname === "/signup"
                    ? "bg-[#6E9A47] text-[#0F2E12]"
                    : "border border-white/15 bg-[#163B19] text-[#DCEBCA] hover:bg-[#245A1F] hover:text-white"
                }`}
              >
                Register
              </Link>
            </div>
          )}
        </div>

        {/* Preview-mode 1-tap screen switcher (shown ONLY when Supabase env is unconfigured in local/sandbox preview) */}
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

      {/* Mobile-First Fixed Bottom Thumb-Zone Bar (ONLY the 5 main student tabs, md:hidden; full tab names with zero ellipsis) */}
      {profile && (
        <nav
          aria-label="Mobile primary navigation"
          data-nav-shown={mobileNavShown ? "true" : "false"}
          onFocusCapture={() => setHiddenOnPath(null)}
          className="pq-mobile-bottom-nav pq-mobile-bottom-nav-enter fixed inset-x-0 bottom-0 z-40 w-full max-w-full border-t border-white/10 bg-[#0F2E12]/98 pb-[env(safe-area-inset-bottom)] text-white backdrop-blur-md md:hidden"
        >
          <ul className="grid w-full grid-cols-5 px-1 py-1">
            {STUDENT_NAV_TABS.map((tab, index) => {
              const active = tab.activeMatch(pathname);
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
                        active ? "bg-[#1B461B] text-[#DCEBCA]" : "text-current"
                      }`}
                    >
                      <MobileTabIcon name={tab.name} />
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
