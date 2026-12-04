"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { STUDENT_ACCOUNT_LINKS } from "@/lib/nav-data";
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
  profile: Profile;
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

  const isAdmin = profile.role === "admin";
  const roleLabel = isAdmin ? "Admin" : "Student";

  return (
    <div ref={menuRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-haspopup="menu"
        className="flex min-h-11 items-center gap-2.5 rounded-full py-1 pl-1 pr-2 text-left text-white transition-colors hover:bg-white/10 cursor-pointer"
      >
        <span className="flex h-8 w-8 sm:h-9 sm:w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#A9C78B] to-[#3F7A2E] text-xs font-bold text-[#0F2E12] ring-2 ring-white/25">
          {initialsFrom(profile.display_name)}
        </span>
        <span className="hidden sm:block leading-tight">
          <span className="block text-xs font-semibold text-white">
            {profile.display_name}
          </span>
          <span className="block text-[11px] text-[#B5C99A]">{roleLabel}</span>
        </span>
        <svg
          className={`h-3.5 w-3.5 text-[#B5C99A] transition-transform duration-200 ${
            open ? "rotate-180" : ""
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
      </button>

      {open && (
        <div
          role="menu"
          className="absolute right-0 mt-2 w-60 rounded-2xl border border-[#c7ddb5] bg-white p-2 text-[#0F2E12] shadow-adjusted z-50"
        >
          <div className="border-b border-[#ddead1] px-3 py-2.5">
            <p className="text-sm font-bold text-[#0F2E12]">
              {profile.display_name}
            </p>
            <p className="text-xs text-[#606F49]">
              @{profile.username} · {roleLabel}
            </p>
          </div>

          <div className="py-1.5 space-y-0.5 text-sm">
            {STUDENT_ACCOUNT_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="flex min-h-10 items-center justify-between rounded-xl px-3 py-2 font-medium text-[#0F2E12] hover:bg-[#ddead1]/70 transition-colors"
              >
                <span>{link.name}</span>
                <span className="text-xs text-[#658354]">›</span>
              </Link>
            ))}

            {/* Strictly shown ONLY to verified admins — students never see Admin links */}
            {isAdmin && (
              <Link
                href="/admin"
                onClick={() => setOpen(false)}
                className="flex min-h-10 items-center justify-between rounded-xl px-3 py-2 font-semibold text-[#245A1F] hover:bg-[#ddead1]/80 transition-colors"
              >
                <span>Admin Console</span>
                <span className="rounded-full bg-[#ddead1] px-2 py-0.5 text-[10px] font-bold text-[#245A1F]">
                  Admin
                </span>
              </Link>
            )}
          </div>

          <div className="border-t border-[#ddead1] pt-1.5 space-y-1">
            {isPreviewMode && (
              <>
                <Link
                  href="/login"
                  onClick={() => setOpen(false)}
                  className="flex min-h-10 items-center justify-between rounded-xl px-3 py-2 text-xs font-semibold text-[#245A1F] hover:bg-[#ddead1]/65 transition-colors"
                >
                  <span>Sign In / Log In</span>
                  <span>→</span>
                </Link>
                <Link
                  href="/signup"
                  onClick={() => setOpen(false)}
                  className="flex min-h-10 items-center justify-between rounded-xl px-3 py-2 text-xs font-semibold text-[#245A1F] hover:bg-[#ddead1]/65 transition-colors"
                >
                  <span>Register Account</span>
                  <span>→</span>
                </Link>
              </>
            )}

            {!isPreviewMode && (
              <form action="/auth/signout" method="post">
                <button
                  type="submit"
                  className="flex min-h-10 w-full items-center rounded-xl px-3 py-2 text-left text-xs font-semibold text-red-700 hover:bg-red-50 cursor-pointer transition-colors"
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
