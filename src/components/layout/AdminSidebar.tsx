"use client";

import React, { Suspense } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ArrowLeft,
  BookOpen,
  ClipboardList,
  LayoutDashboard,
  Settings,
  SlidersHorizontal,
  Tags,
  Timer,
  Trash2,
  Users,
} from "lucide-react";
import { ADMIN_SIDEBAR_LINKS } from "@/lib/nav-data";

function AdminNavIcon({ href, active }: { href: string; active: boolean }) {
  const iconProps = {
    className: `h-4 w-4 shrink-0 ${active ? "text-[#A9C78B] lg:text-[#245A1F]" : "text-[#3F7A2E]"}`,
    strokeWidth: 1.9,
    "aria-hidden": true as const,
  };
  switch (href) {
    case "/admin":
      return <LayoutDashboard {...iconProps} />;
    case "/admin/modules":
      return <BookOpen {...iconProps} />;
    case "/admin/labels":
      return <Tags {...iconProps} />;
    case "/admin/challenges":
      return <Timer {...iconProps} />;
    case "/admin/users":
      return <Users {...iconProps} />;
    case "/admin/trash":
      return <Trash2 {...iconProps} />;
    case "/admin/settings":
      return <Settings {...iconProps} />;
    default:
      return <ClipboardList {...iconProps} />;
  }
}

function AdminSidebarInner({ pathname }: { pathname: string }) {
  return (
    <>
      {/* Mobile-first Scroll-Snap pill bar with custom botanical scrollbar (< lg) */}
      <nav
        aria-label="Admin sections"
        className="pq-scroll-x pq-snap-x mb-4 flex w-full max-w-full min-w-0 items-center gap-2 rounded-2xl border border-[#ddead1] bg-white px-3 pb-2.5 pt-2 shadow-news lg:hidden"
      >
        {ADMIN_SIDEBAR_LINKS.map((item) => {
          const active = item.exact
            ? pathname === item.href
            : pathname === item.href || pathname.startsWith(`${item.href}/`);
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`pq-snap-item inline-flex min-h-9 shrink-0 items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-semibold transition-colors ${
                active
                  ? "bg-[#0F2E12] text-white"
                  : "border border-[#ddead1] bg-[#F4F7F1] text-[#245A1F] active:bg-[#ddead1]"
              }`}
            >
              <AdminNavIcon href={item.href} active={active} />
              <span>{item.name}</span>
            </Link>
          );
        })}
      </nav>

      {/* Desktop (lg+) floating "Admin Console" card — full container active signifier (zero left bolder border) */}
      <aside className="hidden overflow-hidden rounded-2xl border border-[#ddead1] bg-white shadow-card lg:block">
        <div className="flex items-center gap-2.5 bg-[#0F2E12] px-5 py-4 text-white">
          <SlidersHorizontal
            className="h-4 w-4 text-[#A9C78B]"
            strokeWidth={2}
            aria-hidden="true"
          />
          <span className="text-sm font-semibold">Admin Console</span>
        </div>

        <ul className="space-y-1 p-2">
          {ADMIN_SIDEBAR_LINKS.map((item) => {
            const active = item.exact
              ? pathname === item.href
              : pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={`flex min-h-10 items-center gap-3 rounded-xl border px-3.5 py-2.5 text-sm transition-colors ${
                    active
                      ? "border-[#b3cf99] bg-[#EEF3E9] font-semibold text-[#0F2E12]"
                      : "border-transparent text-[#4b6043] hover:bg-[#F4F7F1] hover:text-[#0F2E12]"
                  }`}
                >
                  <AdminNavIcon href={item.href} active={active} />
                  <span>{item.name}</span>
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="border-t border-[#EEF3E9] bg-[#F8FAF6] px-4 py-3">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#245A1F] transition-colors hover:text-[#3F7A2E]"
          >
            <ArrowLeft className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
            <span>Switch to Student Portal</span>
          </Link>
        </div>
      </aside>
    </>
  );
}

function AdminSidebarWithPath() {
  const pathname = usePathname() || "/admin";
  return <AdminSidebarInner pathname={pathname} />;
}

export function AdminSidebar() {
  return (
    <Suspense fallback={<AdminSidebarInner pathname="/admin" />}>
      <AdminSidebarWithPath />
    </Suspense>
  );
}
