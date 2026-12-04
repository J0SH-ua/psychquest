"use client";

import React, { Suspense, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AppNavItems, type NavItem } from "@/lib/nav-data";
import type { Profile } from "@/types/db";
import { useTheme } from "./ThemeProvider";
import { UserMenu } from "./UserMenu";

function isItemActive(pathname: string, item: NavItem) {
  if (item.link === "/") return pathname === "/";
  const prefixes = item.matchPrefixes ?? [item.link];
  return prefixes.some(
    (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`),
  );
}

function AppNavBarInner({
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
  const { dark, toggleDark } = useTheme();
  const [hoveredMenu, setHoveredMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [expandedMobile, setExpandedMobile] = useState<string | null>(null);

  const showAdmin = profile?.role === "admin" || isPreviewMode;
  const navItems: NavItem[] = showAdmin
    ? [
        ...AppNavItems,
        {
          name: "Admin",
          link: "/admin",
          matchPrefixes: ["/admin"],
          submenu: [
            {
              name: "Admin Overview",
              link: "/admin",
              text: "System counts, modules, students, and recent activity",
            },
            {
              name: "Modules & Editor",
              link: "/admin/modules",
              text: "Create, import from Word, and manage module questions",
            },
            {
              name: "Labels & Challenges",
              link: "/admin/labels",
              text: "Organize categories, subjects, tags, and timed challenges",
            },
            {
              name: "Users, Trash & Settings",
              link: "/admin/users",
              text: "Manage roles, soft-deleted modules, and security settings",
            },
          ],
        },
      ]
    : AppNavItems;

  return (
    <>
      <nav
        aria-label="Primary"
        className="sticky top-0 z-50 border-b border-[#245A1F]/90 bg-[#0F2E12]/95 text-white backdrop-blur-md transition-colors duration-500 dark:bg-[#081A0A]/95"
      >
        <div className="mx-auto flex h-17 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          {/* Brand Logo (modeled on 4.webp header left) */}
          <Link
            href="/"
            className="flex items-center gap-3 group shrink-0"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#658354]/60 bg-[#173D1A] text-[#A9C78B] shadow-sm transition-transform duration-300 group-hover:scale-105">
              <svg
                className="h-6 w-6"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M9.5 3A3.5 3.5 0 006 6.5c0 .44.08.86.23 1.25A3.5 3.5 0 004 11c0 1.3.7 2.43 1.75 3.04A3.5 3.5 0 008.5 19.5H10V3h-.5zM14.5 3A3.5 3.5 0 0118 6.5c0 .44-.08.86-.23 1.25A3.5 3.5 0 0120 11c0 1.3-.7 2.43-1.75 3.04A3.5 3.5 0 0115.5 19.5H14V3h.5z"
                />
                <path strokeLinecap="round" d="M10 8h2M14 11h-2M10 14h2" />
              </svg>
            </span>
            <span className="flex items-center gap-2.5">
              <span className="text-lg font-extrabold tracking-wider text-white">
                PSYCH<span className="text-[#A9C78B]">QUEST</span>
              </span>
              <span
                aria-hidden="true"
                className="hidden xl:inline-block h-6 w-px bg-[#4b6043]"
              />
              <span className="hidden xl:block text-[10px] font-semibold uppercase leading-tight tracking-[0.14em] text-[#B5C99A]">
                College of Arts
                <br />
                &amp; Sciences
              </span>
            </span>
          </Link>

          {/* Desktop Navigation Links + Dropdowns (MyCode Nav.svelte + 4.webp underline) */}
          <ul className="hidden lg:flex h-full items-center gap-1 xl:gap-2">
            {navItems.map((item) => {
              const active = isItemActive(pathname, item);
              const isOpen = hoveredMenu === item.name;

              return (
                <li
                  key={item.name}
                  className="relative flex h-full items-center"
                  onMouseEnter={() => setHoveredMenu(item.name)}
                  onMouseLeave={() => setHoveredMenu(null)}
                >
                  <Link
                    href={item.link}
                    className={`relative flex h-full items-center gap-1.5 px-3.5 text-sm font-medium transition-colors duration-300 ${
                      active
                        ? "text-white font-semibold"
                        : "text-[#CFE1B9]/85 hover:text-white"
                    }`}
                  >
                    <span>{item.name}</span>
                    {item.submenu && (
                      <svg
                        className={`h-3.5 w-3.5 text-[#95bb72] transition-transform duration-300 ${
                          isOpen ? "rotate-180" : ""
                        }`}
                        viewBox="0 0 20 20"
                        fill="currentColor"
                        aria-hidden="true"
                      >
                        <path
                          fillRule="evenodd"
                          d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z"
                          clipRule="evenodd"
                        />
                      </svg>
                    )}

                    {/* Active bottom underline bar matching 4.webp */}
                    <span
                      className={`absolute bottom-0 left-3 right-3 h-[3px] rounded-t-full transition-all duration-300 ${
                        active
                          ? "bg-[#87ab69] opacity-100"
                          : "bg-transparent opacity-0"
                      }`}
                    />
                  </Link>

                  {/* Hover Submenu Card (MyCode Nav.svelte style) */}
                  {item.submenu && isOpen && (
                    <div className="absolute left-1/2 top-full w-80 -translate-x-1/2 pt-2 z-50">
                      <div className="rounded-[18px] border border-[#c7ddb5] bg-white p-2.5 text-[#0F2E12] shadow-adjusted dark:border-[#4b6043] dark:bg-[#132A15] dark:text-[#DCEBCA]">
                        {item.submenu.map((sub) => {
                          const subActive = pathname === sub.link;
                          return (
                            <Link
                              key={sub.link}
                              href={sub.link}
                              onClick={() => setHoveredMenu(null)}
                              className={`block rounded-xl p-3 transition-all duration-200 ${
                                subActive
                                  ? "bg-[#ddead1] text-[#0F2E12] dark:bg-[#245A1F] dark:text-white"
                                  : "hover:bg-[#DCEBCA]/65 dark:hover:bg-[#245A1F]/50"
                              }`}
                            >
                              <div className="flex items-center justify-between gap-2">
                                <span className="text-sm font-bold text-[#245A1F] dark:text-[#A9C78B]">
                                  {sub.name}
                                </span>
                                <span className="text-xs text-[#658354] dark:text-[#97A97C]">
                                  →
                                </span>
                              </div>
                              <p className="mt-0.5 text-xs leading-relaxed text-[#606F49] dark:text-[#B5C99A]">
                                {sub.text}
                              </p>
                            </Link>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </li>
              );
            })}
          </ul>

          {/* Right Controls: Search, Due Flashcards Bell, Theme Toggle, Profile Pill, Mobile Menu */}
          <div className="flex items-center gap-2 sm:gap-2.5">
            <Link
              href="/search"
              aria-label="Search modules and key terms"
              title="Search modules & key terms"
              className={`flex h-9 w-9 items-center justify-center rounded-full border transition-all duration-300 ${
                pathname === "/search"
                  ? "border-[#95bb72] bg-[#245A1F] text-white"
                  : "border-[#4b6043]/70 bg-[#173D1A]/80 text-[#CFE1B9] hover:border-[#87ab69] hover:bg-[#245A1F] hover:text-white"
              }`}
            >
              <svg
                className="h-4 w-4"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                aria-hidden="true"
              >
                <circle cx="11" cy="11" r="7" />
                <path strokeLinecap="round" d="M20 20l-3.5-3.5" />
              </svg>
            </Link>

            <Link
              href="/practice/flashcards"
              aria-label={`Due flashcards (${dueFlashcardsCount})`}
              title={`${dueFlashcardsCount} due flashcards`}
              className="relative flex h-9 w-9 items-center justify-center rounded-full border border-[#4b6043]/70 bg-[#173D1A]/80 text-[#CFE1B9] transition-all duration-300 hover:border-[#87ab69] hover:bg-[#245A1F] hover:text-white"
            >
              <svg
                className="h-4 w-4"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M15 17h5l-1.4-1.4A2 2 0 0118 14.17V11a6 6 0 10-12 0v3.17a2 2 0 01-.6 1.43L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"
                />
              </svg>
              {dueFlashcardsCount > 0 && (
                <span className="absolute -right-0.5 -top-0.5 flex h-3.5 min-w-3.5 items-center justify-center rounded-full bg-[#6E9A47] px-1 text-[9px] font-extrabold text-white ring-2 ring-[#0F2E12]">
                  {dueFlashcardsCount > 99 ? "99+" : dueFlashcardsCount}
                </span>
              )}
            </Link>

            {/* Dark/Light Theme Toggle (MyCode Nav.svelte style) */}
            <button
              type="button"
              onClick={toggleDark}
              aria-label="Toggle color theme"
              title={dark ? "Switch to Light Palette" : "Switch to Dark Moss"}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[#4b6043]/70 bg-[#173D1A]/80 text-[#CFE1B9] transition-all duration-300 hover:border-[#87ab69] hover:bg-[#245A1F] hover:text-white cursor-pointer"
            >
              {dark ? (
                <svg
                  className="h-4 w-4 text-[#A9C78B] transition-transform duration-500 rotate-180"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <circle cx="12" cy="12" r="4" />
                  <path
                    strokeLinecap="round"
                    d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32l1.41 1.41M2 12h2m16 0h2M4.93 19.07l1.41-1.41m11.32-11.32l1.41-1.41"
                  />
                </svg>
              ) : (
                <svg
                  className="h-4 w-4 transition-transform duration-500"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z"
                  />
                </svg>
              )}
            </button>

            <UserMenu profile={profile} isPreviewMode={isPreviewMode} />

            {/* Mobile Hamburger Button */}
            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label="Toggle mobile navigation"
              aria-expanded={mobileOpen}
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#4b6043] bg-[#173D1A] text-white lg:hidden cursor-pointer"
            >
              {mobileOpen ? (
                <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" d="M6 6l12 12M18 6L6 18" />
                </svg>
              ) : (
                <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" d="M4 7h16M4 12h16M4 17h16" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Drawer + Backdrop (ported from MyCode Nav.svelte) */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            onClick={() => setMobileOpen(false)}
            className="fixed inset-0 bg-black/50 backdrop-blur-xs"
          />
          <aside className="fixed right-0 top-0 flex h-full w-80 max-w-[88vw] flex-col justify-between overflow-y-auto border-l border-[#245A1F] bg-[#0F2E12] p-5 text-white shadow-2xl">
            <div>
              <div className="mb-6 flex items-center justify-between border-b border-[#245A1F] pb-4">
                <div>
                  <p className="text-base font-extrabold tracking-wide">
                    PSYCH<span className="text-[#A9C78B]">QUEST</span>
                  </p>
                  <p className="text-[11px] text-[#A6B98B]">Navigation Menu</p>
                </div>
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close navigation menu"
                  className="rounded-lg border border-[#4b6043] p-1.5 text-[#CFE1B9] hover:bg-[#245A1F]"
                >
                  ✕
                </button>
              </div>

              <ul className="space-y-1.5">
                {navItems.map((item) => {
                  const active = isItemActive(pathname, item);
                  const expanded = expandedMobile === item.name;
                  return (
                    <li key={item.name} className="rounded-xl border border-transparent">
                      <div className="flex items-center justify-between">
                        <Link
                          href={item.link}
                          onClick={() => setMobileOpen(false)}
                          className={`flex-1 rounded-xl px-3.5 py-2.5 text-sm font-semibold transition-colors ${
                            active
                              ? "bg-[#245A1F] text-[#DCEBCA]"
                              : "text-[#CFE1B9] hover:bg-[#173D1A]"
                          }`}
                        >
                          {item.name}
                        </Link>
                        {item.submenu && (
                          <button
                            type="button"
                            onClick={() =>
                              setExpandedMobile(expanded ? null : item.name)
                            }
                            aria-label={`Expand ${item.name}`}
                            className="ml-1 rounded-xl px-3 py-2.5 text-[#A9C78B] hover:bg-[#173D1A]"
                          >
                            <span
                              className={`inline-block transition-transform duration-300 ${
                                expanded ? "rotate-180" : ""
                              }`}
                            >
                              ▾
                            </span>
                          </button>
                        )}
                      </div>

                      {item.submenu && expanded && (
                        <div className="mt-1 ml-3 space-y-1 border-l-2 border-[#3F7A2E] pl-3 py-1">
                          {item.submenu.map((sub) => (
                            <Link
                              key={sub.link}
                              href={sub.link}
                              onClick={() => setMobileOpen(false)}
                              className="block rounded-lg px-3 py-2 text-xs text-[#CFE1B9] hover:bg-[#173D1A] hover:text-white"
                            >
                              <span className="font-semibold block text-[#A9C78B]">
                                {sub.name}
                              </span>
                              <span className="text-[11px] text-[#97A97C]">
                                {sub.text}
                              </span>
                            </Link>
                          ))}
                        </div>
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>

            <div className="mt-8 border-t border-[#245A1F] pt-4 text-xs text-[#97A97C]">
              <p className="font-semibold text-[#CFE1B9]">
                College of Arts &amp; Sciences
              </p>
              <p className="mt-0.5">Dashboard active · Sub-pages in development</p>
            </div>
          </aside>
        </div>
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
  return <AppNavBarInner pathname={pathname} {...props} />;
}

export function AppNav(props: {
  profile?: Profile | null;
  dueFlashcardsCount?: number;
  isPreviewMode?: boolean;
}) {
  return (
    <Suspense
      fallback={
        <AppNavBarInner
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
