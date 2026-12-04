import Link from "next/link";
import { FooterQuickLinks } from "@/lib/nav-data";

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-[#245A1F] bg-[#0F2E12] text-[#DCEBCA] transition-colors duration-500 dark:bg-[#071608]">
      {/* Subtle botanical glow accents */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-[#3F7A2E]/20 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-[#6E9A47]/15 blur-3xl"
      />

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-4">
            <Link href="/" className="inline-flex items-center gap-3 group">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#245A1F] border border-[#658354]/50 text-[#A9C78B] transition-transform duration-300 group-hover:scale-105">
                <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M9.5 3A3.5 3.5 0 006 6.5c0 .44.08.86.23 1.25A3.5 3.5 0 004 11c0 1.3.7 2.43 1.75 3.04A3.5 3.5 0 008.5 19.5H10V3h-.5zM14.5 3A3.5 3.5 0 0118 6.5c0 .44-.08.86-.23 1.25A3.5 3.5 0 0120 11c0 1.3-.7 2.43-1.75 3.04A3.5 3.5 0 0115.5 19.5H14V3h.5z"
                  />
                  <path strokeLinecap="round" d="M10 8h2M14 11h-2M10 14h2" />
                </svg>
              </span>
              <div>
                <span className="block text-lg font-extrabold tracking-wide text-white">
                  PSYCH<span className="text-[#A9C78B]">QUEST</span>
                </span>
                <span className="block text-[10px] font-semibold tracking-[0.18em] uppercase text-[#A6B98B]">
                  College of Arts &amp; Sciences
                </span>
              </div>
            </Link>

            <p className="max-w-sm text-sm leading-relaxed text-[#B5C99A]">
              An academic psychology study hub combining curated faculty modules,
              Leitner spaced-repetition flashcards, weak-spot diagnostics, and
              weekly timed challenges.
            </p>

            <div className="flex flex-wrap items-center gap-2 pt-1">
              <span className="rounded-full border border-[#4b6043] bg-[#173D1A] px-3 py-1 text-xs font-medium text-[#CFE1B9]">
                BS Psychology Portal
              </span>
              <span className="rounded-full border border-[#4b6043] bg-[#173D1A] px-3 py-1 text-xs font-medium text-[#A9C78B]">
                Dashboard v1.0
              </span>
            </div>
          </div>

          {/* Quick Links Columns (MyCode Footer.svelte pattern) */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4 lg:col-span-8">
            {FooterQuickLinks.map((section) => (
              <div key={section.nav}>
                <h3 className="mb-3.5 text-xs font-bold uppercase tracking-[0.14em] text-[#A9C78B]">
                  {section.nav}
                </h3>
                <ul className="space-y-2 text-sm">
                  {section.contents.map((item) => (
                    <li key={item.link + item.navName}>
                      <Link
                        href={item.link}
                        className="text-[#CFE1B9]/85 transition-all duration-300 hover:translate-x-0.5 hover:text-white inline-block"
                      >
                        {item.navName}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-[#245A1F] pt-6 text-xs text-[#97A97C] sm:flex-row">
          <p>© 2026 PsychQuest · Department of Psychology. All rights reserved.</p>
          <p className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-[#6E9A47]" />
            <span>Dashboard Live · Other Modules In Development</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
