"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ChevronDown,
  ChevronRight,
  LogOut,
  ShieldCheck,
  X,
} from "lucide-react";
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
  const [mounted, setMounted] = useState(false);
  const [visible, setVisible] = useState(false);
  const menuRef = useRef<HTMLDivElement | null>(null);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const openMenu = useCallback(() => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    setMounted(true);
    requestAnimationFrame(() => {
      requestAnimationFrame(() => setVisible(true));
    });
  }, []);

  const closeMenu = useCallback(() => {
    setVisible(false);
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    closeTimerRef.current = setTimeout(() => {
      setMounted(false);
    }, 260);
  }, []);

  const toggleMenu = useCallback(() => {
    if (mounted && visible) {
      closeMenu();
    } else {
      openMenu();
    }
  }, [mounted, visible, closeMenu, openMenu]);

  useEffect(() => {
    return () => {
      if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    };
  }, []);

  useEffect(() => {
    if (!mounted) return;

    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeMenu();
    };
    const handleOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        closeMenu();
      }
    };

    document.addEventListener("keydown", handleKey);
    document.addEventListener("mousedown", handleOutside);
    return () => {
      document.removeEventListener("keydown", handleKey);
      document.removeEventListener("mousedown", handleOutside);
    };
  }, [mounted, closeMenu]);

  const isAdmin = profile.role === "admin";
  const roleLabel = isAdmin ? "Admin" : "Student";

  return (
    <div ref={menuRef} className="relative">
      <button
        type="button"
        onClick={toggleMenu}
        aria-expanded={visible}
        aria-haspopup="menu"
        aria-label={`Account menu for ${profile.display_name}`}
        className="flex min-h-10 min-w-10 items-center justify-center gap-2 rounded-xl p-1 text-left text-white transition-colors duration-150 active:scale-95 hover:bg-white/8 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A9C78B] sm:pl-1.5 sm:pr-2.5 cursor-pointer"
      >
        {/* Flat clean avatar signifier (no embossed gradient ring) */}
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/12 bg-[#1B461B] text-xs font-bold text-[#DCEBCA] sm:h-8 sm:w-8">
          {initialsFrom(profile.display_name)}
        </span>
        <span className="hidden leading-tight sm:block">
          <span className="block text-xs font-semibold text-white">
            {profile.display_name}
          </span>
          <span className="block text-[11px] text-[#B5C99A]">{roleLabel}</span>
        </span>
        <ChevronDown
          aria-hidden="true"
          strokeWidth={2}
          className={`hidden h-3.5 w-3.5 text-[#B5C99A] transition-transform duration-200 sm:block ${
            visible ? "rotate-180" : ""
          }`}
        />
      </button>

      {mounted && (
        <>
          {/* Mobile overlay backdrop (< sm) */}
          <div
            aria-hidden="true"
            onClick={closeMenu}
            className={`fixed inset-0 z-[75] bg-[#0F2E12]/45 backdrop-blur-[2px] transition-opacity duration-200 sm:hidden ${
              visible ? "opacity-100" : "opacity-0"
            }`}
          />

          {/* Mobile-first Animated Slide-Up Bottom Sheet -> Desktop (sm+) Overlay Popover */}
          <div
            role="menu"
            className={`pq-scroll-y fixed inset-x-0 bottom-0 z-[80] max-h-[82dvh] rounded-t-3xl border-t border-[#ddead1] bg-white px-4 pb-[calc(1.25rem+env(safe-area-inset-bottom))] pt-3 text-[#0F2E12] shadow-adjusted transition-all duration-250 ease-[cubic-bezier(0.16,1,0.3,1)] sm:absolute sm:inset-x-auto sm:bottom-auto sm:right-0 sm:top-full sm:mt-2 sm:max-h-none sm:w-64 sm:origin-top-right sm:rounded-2xl sm:border sm:p-2 ${
              visible
                ? "translate-y-0 opacity-100 sm:scale-100"
                : "translate-y-full opacity-0 sm:translate-y-1 sm:scale-95"
            }`}
          >
            {/* Mobile grab bar */}
            <div className="mb-2 flex items-center justify-between sm:hidden">
              <span className="mx-auto h-1 w-10 rounded-full bg-[#c7ddb5]" />
            </div>

            {/* Profile Summary */}
            <div className="flex items-center gap-3 rounded-xl bg-[#F4F7F1] px-3.5 py-3 sm:border-b sm:border-[#EEF3E9] sm:bg-transparent sm:px-3 sm:py-2.5">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#245A1F] text-xs font-bold text-[#DCEBCA] sm:hidden">
                {initialsFrom(profile.display_name)}
              </span>
              <div className="min-w-0 flex-1">
                <p className="break-words text-sm font-semibold leading-snug text-[#0F2E12]">
                  {profile.display_name}
                </p>
                <p className="break-words text-xs leading-snug text-[#606F49]">
                  @{profile.username} / {roleLabel}
                </p>
              </div>
              <button
                type="button"
                onClick={closeMenu}
                aria-label="Close account menu"
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#ddead1] bg-white text-[#4b6043] transition-colors hover:bg-[#F4F7F1] sm:hidden cursor-pointer"
              >
                <X className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
              </button>
            </div>

            {/* Student Account Links */}
            <div className="mt-2 space-y-1 sm:mt-1 sm:space-y-0.5 sm:py-1">
              {STUDENT_ACCOUNT_LINKS.map((link, idx) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={closeMenu}
                  style={{
                    transitionDelay: visible ? `${35 + idx * 30}ms` : "0ms",
                  }}
                  className={`flex min-h-11 items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-medium text-[#0F2E12] transition-all duration-200 active:bg-[#ddead1] hover:bg-[#F4F7F1] sm:min-h-10 sm:px-3 sm:py-2 ${
                    visible
                      ? "translate-y-0 opacity-100"
                      : "translate-y-2 opacity-0"
                  }`}
                >
                  <span>{link.name}</span>
                  <ChevronRight
                    className="h-4 w-4 text-[#728359]"
                    strokeWidth={1.9}
                    aria-hidden="true"
                  />
                </Link>
              ))}

              {/* Strictly rendered ONLY for verified admins */}
              {isAdmin && (
                <Link
                  href="/admin"
                  onClick={closeMenu}
                  style={{
                    transitionDelay: visible
                      ? `${35 + STUDENT_ACCOUNT_LINKS.length * 30}ms`
                      : "0ms",
                  }}
                  className={`flex min-h-11 items-center justify-between rounded-xl bg-[#EEF3E9] px-3.5 py-2.5 text-sm font-semibold text-[#245A1F] transition-all duration-200 active:bg-[#ddead1] hover:bg-[#ddead1]/80 sm:min-h-10 sm:bg-transparent sm:px-3 sm:py-2 ${
                    visible
                      ? "translate-y-0 opacity-100"
                      : "translate-y-2 opacity-0"
                  }`}
                >
                  <span className="inline-flex items-center gap-2">
                    <ShieldCheck className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                    <span>Admin Console</span>
                  </span>
                  <span className="rounded-full bg-[#245A1F] px-2 py-0.5 text-[10px] font-semibold text-white">
                    Admin
                  </span>
                </Link>
              )}
            </div>

            {/* Session / Auth Actions */}
            <div className="mt-2 space-y-1.5 border-t border-[#EEF3E9] pt-2 sm:mt-1 sm:space-y-1 sm:pt-1.5">
              {isPreviewMode ? (
                <div className="grid grid-cols-2 gap-2 sm:grid-cols-1 sm:gap-1">
                  <Link
                    href="/login"
                    onClick={closeMenu}
                    className="flex min-h-10 items-center justify-center gap-1.5 rounded-xl border border-[#c7ddb5] bg-[#F4F7F1] px-3 py-2 text-xs font-semibold text-[#245A1F] transition-colors hover:bg-[#ddead1] sm:justify-between sm:border-0 sm:bg-transparent"
                  >
                    <span>Sign In</span>
                    <ArrowRight className="hidden h-3.5 w-3.5 sm:inline" strokeWidth={2} aria-hidden="true" />
                  </Link>
                  <Link
                    href="/signup"
                    onClick={closeMenu}
                    className="flex min-h-10 items-center justify-center gap-1.5 rounded-xl bg-[#245A1F] px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#3F7A2E] sm:justify-between sm:bg-transparent sm:text-[#245A1F] sm:hover:bg-[#EEF3E9]"
                  >
                    <span>Register</span>
                    <ArrowRight className="hidden h-3.5 w-3.5 sm:inline" strokeWidth={2} aria-hidden="true" />
                  </Link>
                </div>
              ) : (
                <form action="/auth/signout" method="post">
                  <button
                    type="submit"
                    className="flex min-h-11 w-full items-center justify-center gap-2 rounded-xl border border-red-200 bg-red-50/70 px-3.5 py-2.5 text-sm font-semibold text-red-700 transition-colors active:bg-red-100 hover:bg-red-50 sm:min-h-10 sm:justify-start sm:border-0 sm:bg-transparent sm:px-3 sm:py-2 sm:text-xs cursor-pointer"
                  >
                    <LogOut className="h-4 w-4" strokeWidth={1.9} aria-hidden="true" />
                    <span>Sign out</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </>
      )}
    </div>
  );
}
