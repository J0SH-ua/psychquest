"use client";

import React, { Suspense } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AdminModuleSubRoutes, AdminSidebarItems } from "@/lib/nav-data";

function AdminSidebarInner({ pathname }: { pathname: string }) {
  const sampleModuleSubRoutes = AdminModuleSubRoutes("sample-module");

  return (
    <aside className="overflow-hidden rounded-2xl border border-[#c7ddb5] bg-white shadow-card dark:border-[#4b6043] dark:bg-[#132A15]">
      {/* Deep Moss header matching 4.webp "In this module" card */}
      <div className="flex items-center gap-2.5 bg-[#0F2E12] px-5 py-4 text-white">
        <svg
          className="h-4 w-4 text-[#A9C78B]"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <path strokeLinecap="round" d="M4 6h16M4 12h16M4 18h10" />
        </svg>
        <div>
          <h2 className="text-sm font-bold tracking-wide">Admin Console</h2>
          <p className="text-[11px] text-[#A6B98B]">Faculty &amp; Content Controls</p>
        </div>
      </div>

      <div className="divide-y divide-[#ddead1] p-3 dark:divide-[#245A1F]">
        {AdminSidebarItems.map((section) => (
          <div key={section.group} className="py-2.5 first:pt-1 last:pb-1">
            <p className="px-3 pb-1.5 text-[10px] font-bold uppercase tracking-[0.14em] text-[#658354] dark:text-[#97A97C]">
              {section.group}
            </p>
            <ul className="space-y-1">
              {section.items.map((item) => {
                const active =
                  item.link === "/admin"
                    ? pathname === "/admin"
                    : pathname === item.link || pathname.startsWith(`${item.link}/`);
                return (
                  <li key={item.link}>
                    <Link
                      href={item.link}
                      className={`group flex items-start gap-2.5 rounded-xl px-3 py-2 text-sm transition-all duration-200 ${
                        active
                          ? "border-l-4 border-[#3F7A2E] bg-[#ddead1]/85 font-bold text-[#0F2E12] dark:border-[#95bb72] dark:bg-[#245A1F] dark:text-white"
                          : "text-[#4b6043] hover:bg-[#DCEBCA]/60 hover:text-[#0F2E12] dark:text-[#CFE1B9] dark:hover:bg-[#245A1F]/40"
                      }`}
                    >
                      <span className="flex-1">
                        <span className="block leading-snug">{item.name}</span>
                        <span className="block text-[11px] font-normal text-[#606F49] dark:text-[#A6B98B]">
                          {item.description}
                        </span>
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}

        {/* Module Editor Sub-routes from Technical Specification */}
        <div className="py-2.5">
          <p className="px-3 pb-1.5 text-[10px] font-bold uppercase tracking-[0.14em] text-[#658354] dark:text-[#97A97C]">
            Module Workspace Routes
          </p>
          <div className="flex flex-wrap gap-1.5 px-2 pt-1">
            {sampleModuleSubRoutes.map((sub) => {
              const active = pathname === sub.link;
              return (
                <Link
                  key={sub.link}
                  href={sub.link}
                  className={`rounded-full px-2.5 py-1 text-xs font-medium transition-colors ${
                    active
                      ? "bg-[#245A1F] text-white"
                      : "bg-[#ddead1]/70 text-[#245A1F] hover:bg-[#c7ddb5] dark:bg-[#245A1F]/40 dark:text-[#CFE1B9]"
                  }`}
                >
                  {sub.name}
                </Link>
              );
            })}
          </div>
        </div>
      </div>

      <div className="border-t border-[#ddead1] bg-[#F4F7F1] px-4 py-3 dark:border-[#245A1F] dark:bg-[#0F2E12]/60">
        <Link
          href="/"
          className="flex items-center justify-between text-xs font-bold text-[#245A1F] hover:text-[#3F7A2E] dark:text-[#A9C78B]"
        >
          <span>← Back to Student Dashboard</span>
          <span className="rounded-full bg-[#ddead1] px-2 py-0.5 text-[10px] text-[#0F2E12] dark:bg-[#245A1F] dark:text-[#DCEBCA]">
            Live
          </span>
        </Link>
      </div>
    </aside>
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
