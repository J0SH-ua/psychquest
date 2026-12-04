"use client";

import React, { Suspense } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { STUDENT_NAV_TABS } from "@/lib/nav-data";
import type { Profile } from "@/types/db";
import { UserMenu } from "./UserMenu";

function MobileTabIcon({ name }: { name: string }) {
  switch (name) {
    case "Dashboard":
      return (
        <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9">
          <rect x="3" y="3" width="7.5" height="7.5" rx="1.8" />
          <rect x="13.5" y="3" width="7.5" height="7.5" rx="1.8" />
          <rect x="3" y="13.5" width="7.5" height="7.5" rx="1.8" />
          <rect x="13.5" y="13.5" width="7.5" height="7.5" rx="1.8" />
        </svg>
      );
    case "Study":
      return (
        <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9">
          <path strokeLinecap="round" strokeLinejoin="round" d="M4 5.5A2.5 2.5 0 016.5 3H20v16H6.5A2.5 2.5 0 004 21.5V5.5z" />
          <path strokeLinecap="round" d="M8 7h8M8 11h6" />
        </svg>
      );
    case "Practice":
      return (
        <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9">
          <rect x="4" y="5" width="16" height="14" rx="2.5" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4" />
        </svg>
      );
    case "Challenges":
      return (
        <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9">
          <circle cx="12" cy="13" r="8" />
          <path strokeLinecap="round" d="M12 9v4l2.5 2M9.5 3h5" />
        </svg>
      );
    default:
      return (
        <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9">
          <path strokeLinecap="round" strokeLinejoin="round" d="M8 21h8M12 17v4M6 4h12v5a6 6 0 01-12 0V4z" />
          <path strokeLinecap="round" d="M6 6H4a2 2 0 000 4h2M18 6h2a2 2 0 010 4h-2" />
        </svg>
      );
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
  return (
    <>
      {/* Top Header Bar modeled directly on 4.webp */}
      <header className="sticky top-0 z-50 border-b border-[#1D461E] bg-[#0F2E12] text-white">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
          {/* Brand Logo: Brain Outline + PSYCH + COLLEGE OF ARTS & SCIENCES */}
          <Link
            href={profile ? "/" : "/login"}
            className="flex min-h-11 items-center gap-2.5 shrink-0"
          >
            <svg
              className="h-8 w-8 text-white shrink-0"
              viewBox="0 0 32 32"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.75"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M15 6.5a4 4 0 00-7.4 2.1A4.2 4.2 0 005.5 13a4.3 4.3 0 001.6 3.4A4.2 4.2 0 009 23.2a3.8 3.8 0 006 1.3V6.5z"
              />
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M17 6.5a4 4 0 017.4 2.1A4.2 4.2 0 0126.5 13a4.3 4.3 0 01-1.6 3.4 4.2 4.2 0 01-1.9 6.8 3.8 3.8 0 01-6 1.3V6.5z"
              />
              <path strokeLinecap="round" d="M11.5 11.5h3.5M10.5 16h4.5M17 13.5h3.5M17 18h4" />
            </svg>
            <span className="leading-none">
              <span className="block text-lg sm:text-xl font-bold tracking-[0.12em] text-white">
                PSYCH
              </span>
              <span className="mt-0.5 block text-[8.5px] sm:text-[9px] font-medium uppercase tracking-[0.16em] text-[#B5C99A]">
                College of Arts &amp; Sciences
              </span>
            </span>
          </Link>

          {/* Center Primary Tabs (Desktop/Tablet) — flat links + active green underline bar like 4.webp */}
          {profile && (
            <nav aria-label="Primary" className="hidden md:flex h-full items-center gap-6 lg:gap-8">
              {STUDENT_NAV_TABS.map((tab) => {
                const active = tab.activeMatch(pathname);
                return (
                  <Link
                    key={tab.href}
                    href={tab.href}
                    aria-current={active ? "page" : undefined}
                    className={`relative flex h-full items-center px-1 text-sm transition-colors ${
                      active
                        ? "font-semibold text-white"
                        : "font-normal text-[#CFE1B9]/80 hover:text-white"
                    }`}
                  >
                    <span>{tab.name}</span>
                    <span
                      aria-hidden="true"
                      className={`absolute bottom-2.5 left-0 right-0 h-[2.5px] rounded-full transition-opacity ${
                        active ? "bg-[#6E9A47] opacity-100" : "opacity-0"
                      }`}
                    />
                  </Link>
                );
              })}
            </nav>
          )}

          {/* Right Controls */}
          {profile ? (
            <div className="flex items-center gap-1 sm:gap-2">
              <Link
                href="/search"
                aria-label="Search"
                title="Search modules and key terms"
                className={`flex h-10 w-10 items-center justify-center rounded-full transition-colors ${
                  pathname === "/search"
                    ? "bg-white/15 text-white"
                    : "text-[#CFE1B9] hover:bg-white/10 hover:text-white"
                }`}
              >
                <svg
                  className="h-[18px] w-[18px]"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.9"
                  aria-hidden="true"
                >
                  <circle cx="11" cy="11" r="7" />
                  <path strokeLinecap="round" d="M20 20l-3.8-3.8" />
                </svg>
              </Link>

              <Link
                href="/practice/flashcards"
                aria-label={
                  dueFlashcardsCount > 0
                    ? `${dueFlashcardsCount} due flashcards`
                    : "Flashcards"
                }
                title={
                  dueFlashcardsCount > 0
                    ? `${dueFlashcardsCount} flashcards due`
                    : "Flashcards"
                }
                className="relative flex h-10 w-10 items-center justify-center rounded-full text-[#CFE1B9] transition-colors hover:bg-white/10 hover:text-white"
              >
                <svg
                  className="h-[18px] w-[18px]"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.9"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M15 17h5l-1.4-1.4A2 2 0 0118 14.17V11a6 6 0 10-12 0v3.17a2 2 0 01-.6 1.43L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"
                  />
                </svg>
                {dueFlashcardsCount > 0 && (
                  <span
                    aria-hidden="true"
                    className="absolute right-2 top-2 h-2.5 w-2.5 rounded-full bg-[#6E9A47] ring-2 ring-[#0F2E12]"
                  />
                )}
              </Link>

              <UserMenu profile={profile} isPreviewMode={isPreviewMode} />
            </div>
          ) : (
            /* Guest Auth Header Actions (/login, /signup, /forgot-password, /reset-password) */
            <div className="flex items-center gap-2">
              <Link
                href="/login"
                className={`inline-flex min-h-10 items-center rounded-full px-4 py-2 text-xs sm:text-sm font-semibold transition-colors ${
                  pathname === "/login"
                    ? "bg-[#245A1F] text-white"
                    : "text-[#DCEBCA] hover:bg-white/10 hover:text-white"
                }`}
              >
                Sign In
              </Link>
              <Link
                href="/signup"
                className={`inline-flex min-h-10 items-center rounded-full px-4 py-2 text-xs sm:text-sm font-semibold transition-colors ${
                  pathname === "/signup"
                    ? "bg-[#6E9A47] text-[#0F2E12]"
                    : "border border-[#87ab69] bg-transparent text-[#DCEBCA] hover:bg-[#245A1F] hover:text-white"
                }`}
              >
                Register
              </Link>
            </div>
          )}
        </div>
      </header>

      {/* Mobile-First Bottom Primary Tab Bar (only the 5 main student tabs, md:hidden) */}
      {profile && (
        <nav
          aria-label="Mobile primary navigation"
          className="fixed inset-x-0 bottom-0 z-50 border-t border-[#245A1F] bg-[#0F2E12]/98 pb-[env(safe-area-inset-bottom)] text-white backdrop-blur-md md:hidden"
        >
          <ul className="grid grid-cols-5">
            {STUDENT_NAV_TABS.map((tab) => {
              const active = tab.activeMatch(pathname);
              return (
                <li key={tab.href}>
                  <Link
                    href={tab.href}
                    aria-current={active ? "page" : undefined}
                    className={`relative flex min-h-14 flex-col items-center justify-center gap-0.5 px-1 py-1.5 text-[10px] transition-colors ${
                      active
                        ? "font-semibold text-white"
                        : "font-medium text-[#B5C99A] hover:text-white"
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`absolute top-0 left-3 right-3 h-[2.5px] rounded-b-full ${
                        active ? "bg-[#6E9A47]" : "bg-transparent"
                      }`}
                    />
                    <MobileTabIcon name={tab.name} />
                    <span className="truncate max-w-full">{tab.name}</span>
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
