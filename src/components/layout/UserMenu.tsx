"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import type { Profile } from "@/types/db";

function initialsFrom(name: string) {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "PQ";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0] ?? ""}${parts[parts.length - 1][0] ?? ""}`.toUpperCase();
}

export function UserMenu({
  profile,
  isPreviewMode = false,
}: {
  profile?: Profile | null;
  isPreviewMode?: boolean;
}) {
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const handleOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, []);

  const displayName = profile?.display_name || "A. Santos";
  const roleLabel = profile?.role === "admin" ? "Student · Admin" : "Student";

  return (
    <div ref={menuRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-haspopup="menu"
        className="flex items-center gap-2.5 rounded-full border border-[#4b6043]/80 bg-[#173D1A] py-1 pl-1.5 pr-3 text-left text-white transition-all duration-300 hover:border-[#87ab69] hover:bg-[#245A1F] cursor-pointer"
      >
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#95bb72] to-[#3F7A2E] text-xs font-bold text-[#0F2E12] ring-2 ring-[#CFE1B9]/40">
          {initialsFrom(displayName)}
        </span>
        <span className="hidden sm:block leading-tight">
          <span className="block text-xs font-semibold text-white">
            {displayName}
          </span>
          <span className="block text-[10px] font-medium text-[#B5C99A]">
            {roleLabel}
          </span>
        </span>
        <svg
          className={`h-3.5 w-3.5 text-[#B5C99A] transition-transform duration-300 ${open ? "rotate-180" : ""}`}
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
      </button>

      {open && (
        <div
          role="menu"
          className="absolute right-0 mt-2.5 w-60 rounded-2xl border border-[#c7ddb5] bg-white p-2 text-[#0F2E12] shadow-adjusted dark:border-[#4b6043] dark:bg-[#132A15] dark:text-[#DCEBCA] z-50"
        >
          <div className="border-b border-[#ddead1] px-3 py-2.5 dark:border-[#245A1F]">
            <p className="text-sm font-bold">{displayName}</p>
            <p className="text-xs text-[#606F49] dark:text-[#A6B98B]">
              @{profile?.username || "asantos"} · {profile?.course || "BS Psychology"}
            </p>
          </div>

          <div className="py-1.5 space-y-0.5 text-sm">
            <Link
              href="/account"
              onClick={() => setOpen(false)}
              className="flex items-center justify-between rounded-xl px-3 py-2 font-medium hover:bg-[#ddead1]/70 dark:hover:bg-[#245A1F]/60 transition-colors"
            >
              <span>Account Profile</span>
              <span className="text-xs text-[#658354]">→</span>
            </Link>
            <Link
              href="/account/progress"
              onClick={() => setOpen(false)}
              className="flex items-center justify-between rounded-xl px-3 py-2 font-medium hover:bg-[#ddead1]/70 dark:hover:bg-[#245A1F]/60 transition-colors"
            >
              <span>Reading & Quiz Progress</span>
              <span className="text-xs text-[#658354]">→</span>
            </Link>
            <Link
              href="/account/security"
              onClick={() => setOpen(false)}
              className="flex items-center justify-between rounded-xl px-3 py-2 font-medium hover:bg-[#ddead1]/70 dark:hover:bg-[#245A1F]/60 transition-colors"
            >
              <span>Security Settings</span>
              <span className="text-xs text-[#658354]">→</span>
            </Link>
            <Link
              href="/onboarding"
              onClick={() => setOpen(false)}
              className="flex items-center justify-between rounded-xl px-3 py-2 font-medium hover:bg-[#ddead1]/70 dark:hover:bg-[#245A1F]/60 transition-colors"
            >
              <span>Onboarding Flow</span>
              <span className="text-xs text-[#658354]">→</span>
            </Link>
            {(profile?.role === "admin" || isPreviewMode) && (
              <Link
                href="/admin"
                onClick={() => setOpen(false)}
                className="flex items-center justify-between rounded-xl px-3 py-2 font-semibold text-[#245A1F] hover:bg-[#ddead1]/80 dark:text-[#A9C78B] dark:hover:bg-[#245A1F]/60 transition-colors"
              >
                <span>Admin Console</span>
                <span className="rounded-full bg-[#ddead1] px-2 py-0.5 text-[10px] text-[#245A1F] dark:bg-[#245A1F] dark:text-[#CFE1B9]">
                  Admin
                </span>
              </Link>
            )}
          </div>

          <div className="border-t border-[#ddead1] pt-1.5 dark:border-[#245A1F]">
            {isPreviewMode ? (
              <Link
                href="/login"
                onClick={() => setOpen(false)}
                className="block w-full rounded-xl px-3 py-2 text-left text-xs font-semibold text-[#3F7A2E] hover:bg-[#ddead1]/60 dark:text-[#A9C78B] dark:hover:bg-[#245A1F]/60 transition-colors"
              >
                Auth Pages (/login, /signup) →
              </Link>
            ) : (
              <form action="/auth/signout" method="post">
                <button
                  type="submit"
                  className="w-full rounded-xl px-3 py-2 text-left text-xs font-semibold text-red-700 hover:bg-red-50 dark:text-red-300 dark:hover:bg-red-950/40 cursor-pointer transition-colors"
                >
                  Sign out
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
