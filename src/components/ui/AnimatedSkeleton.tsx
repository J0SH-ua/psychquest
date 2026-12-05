"use client";

import React, { useEffect, useRef } from "react";
import { PsychQuestLogoMark } from "@/components/ui/PsychQuestLogo";
import { initScrollReveal } from "@/lib/scroll-reveal";

/**
 * Scope wrapper that activates PsychQuest's 8-pattern scroll-reveal & post-load
 * entrance choreography directly inside skeleton loading states.
 */
export function SkeletonRevealScope({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const cleanup = initScrollReveal(ref.current);
    return () => cleanup();
  }, []);

  return (
    <div
      ref={ref}
      role="status"
      aria-live="polite"
      aria-busy="true"
      className={`w-full max-w-full overflow-x-clip ${className}`}
    >
      {children}
    </div>
  );
}

export function SkeletonBlock({
  dark = false,
  delayMs = 0,
  className = "",
}: {
  dark?: boolean;
  delayMs?: number;
  className?: string;
}) {
  return (
    <div
      aria-hidden="true"
      style={
        {
          "--sk-delay": `${delayMs}ms`,
        } as React.CSSProperties
      }
      className={`${dark ? "pq-skeleton-dark" : "pq-skeleton"} ${className}`}
    />
  );
}

export function SkeletonIdleStatusPill({
  label = "Preparing workspace",
  dark = true,
}: {
  label?: string;
  dark?: boolean;
}) {
  return (
    <div
      className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 text-[11px] font-semibold ${
        dark
          ? "border-white/15 bg-[#163B19]/85 text-[#DCEBCA]"
          : "border-[#c7ddb5] bg-[#EEF3E9] text-[#245A1F]"
      }`}
    >
      <PsychQuestLogoMark size="xs" mode="loop" />
      <span>{label}</span>
      <span
        aria-hidden="true"
        className="h-1.5 w-1.5 animate-ping rounded-full bg-[#A9C78B]"
      />
    </div>
  );
}

export function DashboardPageSkeleton() {
  return (
    <SkeletonRevealScope className="sm:pb-14">
      {/* Pattern 6 Parallax Hero Skeleton */}
      <section className="relative overflow-hidden bg-[#0F2E12] px-4 pb-10 pt-5 text-white sm:px-6 sm:pb-20 sm:pt-9 lg:px-8">
        <div
          aria-hidden="true"
          data-sr-parallax="0.26"
          className="pointer-events-none absolute -inset-y-10 inset-x-0"
          style={{
            backgroundImage:
              "radial-gradient(circle at 82% 30%, rgba(169,199,139,0.16) 0%, transparent 44%), linear-gradient(135deg, #0F2E12 0%, #153818 56%, #245A1F 100%)",
          }}
        />
        <div
          data-sr="up"
          className="relative mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4"
        >
          <div className="space-y-2.5">
            <SkeletonIdleStatusPill label="Loading dashboard" />
            <SkeletonBlock dark delayMs={60} className="h-8 w-64 rounded-xl sm:h-10 sm:w-80" />
            <SkeletonBlock dark delayMs={120} className="h-4 w-52 rounded-lg sm:w-72" />
          </div>
          <SkeletonBlock dark delayMs={160} className="h-10 w-36 rounded-xl" />
        </div>
      </section>

      <div className="relative z-10 -mt-5 w-full max-w-full sm:mx-auto sm:-mt-12 sm:max-w-7xl sm:px-6 lg:px-8">
        <div className="rounded-t-[26px] border-t border-[#ddead1] bg-white px-4 pb-10 pt-5 shadow-sheet sm:rounded-3xl sm:border sm:p-8 sm:shadow-card">
          {/* Hero KPI Grid + Zoom Preview Skeleton */}
          <div className="grid grid-cols-1 gap-6 md:grid-cols-12">
            <div data-sr="up" className="space-y-4 md:col-span-7">
              <SkeletonBlock delayMs={40} className="h-7 w-3/4 rounded-xl" />
              <SkeletonBlock delayMs={90} className="h-4 w-full rounded-lg" />
              <div
                data-sr-group=""
                data-sr="up"
                data-sr-stagger="55"
                className="grid grid-cols-4 gap-2 pt-2 sm:gap-3"
              >
                {[0, 1, 2, 3].map((i) => (
                  <div
                    key={i}
                    data-sr-item=""
                    className="pq-skeleton-idle-card rounded-xl border border-[#EEF3E9] bg-[#F8FAF6] p-3"
                    style={{ "--sk-delay": `${i * 120}ms` } as React.CSSProperties}
                  >
                    <SkeletonBlock delayMs={i * 80} className="h-3 w-12 rounded" />
                    <SkeletonBlock delayMs={i * 80 + 50} className="mt-2 h-6 w-10 rounded-lg" />
                  </div>
                ))}
              </div>
            </div>

            <div data-sr="right" className="hidden md:col-span-5 md:block">
              <div
                data-sr-zoom=""
                className="pq-skeleton-idle-card rounded-2xl border border-[#ddead1] bg-[#F8FAF6] p-5"
              >
                <SkeletonBlock delayMs={140} className="h-36 w-full rounded-xl" />
              </div>
            </div>
          </div>

          <hr className="my-6 border-[#EEF3E9] sm:my-8" />

          {/* Two-Column Directory + Sections Skeleton */}
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-8">
            <aside data-sr="left" className="hidden lg:col-span-4 lg:block">
              <div className="overflow-hidden rounded-2xl border border-[#ddead1] bg-white p-4 shadow-news space-y-2.5">
                <SkeletonBlock delayMs={60} className="h-10 w-full rounded-xl" />
                {[0, 1, 2, 3, 4].map((i) => (
                  <SkeletonBlock
                    key={i}
                    delayMs={100 + i * 65}
                    className="h-9 w-full rounded-xl"
                  />
                ))}
              </div>
            </aside>

            <div
              data-sr-group=""
              data-sr="up"
              data-sr-stagger="70"
              className="space-y-5 lg:col-span-8"
            >
              <div data-sr-item="">
                <SkeletonBlock delayMs={80} className="h-12 w-full rounded-xl" />
              </div>
              {[0, 1, 2].map((i) => (
                <div
                  key={i}
                  data-sr-item=""
                  className="pq-skeleton-idle-card rounded-3xl border border-[#ddead1] bg-[#FAFDF8] p-5 space-y-3"
                  style={{ "--sk-delay": `${i * 150}ms` } as React.CSSProperties}
                >
                  <SkeletonBlock delayMs={i * 90} className="h-5 w-48 rounded-lg" />
                  <SkeletonBlock delayMs={i * 90 + 60} className="h-24 w-full rounded-2xl" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </SkeletonRevealScope>
  );
}

export function StudyLibraryPageSkeleton() {
  return (
    <SkeletonRevealScope className="sm:pb-14">
      <section className="relative overflow-hidden bg-[#0F2E12] px-4 pb-10 pt-5 text-white sm:px-6 sm:pb-20 sm:pt-9 lg:px-8">
        <div
          aria-hidden="true"
          data-sr-parallax="0.26"
          className="pointer-events-none absolute -inset-y-10 inset-x-0"
          style={{
            backgroundImage:
              "radial-gradient(circle at 82% 28%, rgba(169,199,139,0.16) 0%, transparent 45%), linear-gradient(135deg, #0F2E12 0%, #153818 58%, #245A1F 100%)",
          }}
        />
        <div data-sr="up" className="relative mx-auto max-w-7xl space-y-2.5">
          <SkeletonIdleStatusPill label="Loading module library" />
          <SkeletonBlock dark delayMs={60} className="h-8 w-60 rounded-xl sm:h-10 sm:w-72" />
          <SkeletonBlock dark delayMs={110} className="h-4 w-72 max-w-full rounded-lg" />
        </div>
      </section>

      <div className="relative z-10 -mt-5 w-full max-w-full sm:mx-auto sm:-mt-12 sm:max-w-7xl sm:px-6 lg:px-8">
        <div className="rounded-t-[26px] border-t border-[#ddead1] bg-white px-4 pb-10 pt-5 shadow-sheet sm:rounded-3xl sm:border sm:p-8 sm:shadow-card">
          {/* Sticky Search & Filter Skeleton */}
          <div
            data-sr="up"
            className="rounded-2xl border border-[#ddead1] bg-[#F8FAF6] p-4 space-y-3 sm:rounded-3xl sm:p-5"
          >
            <SkeletonBlock delayMs={40} className="h-11 w-full rounded-xl" />
            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
              {[0, 1, 2, 3].map((i) => (
                <SkeletonBlock
                  key={i}
                  delayMs={80 + i * 50}
                  className="h-11 w-full rounded-xl"
                />
              ))}
            </div>
          </div>

          {/* Staggered Module Cards Skeleton Grid */}
          <div
            data-sr-group=""
            data-sr="up"
            data-sr-stagger="70"
            className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3"
          >
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <div
                key={i}
                data-sr-item=""
                className="pq-skeleton-idle-card overflow-hidden rounded-3xl border border-[#ddead1] bg-white shadow-news"
                style={{ "--sk-delay": `${i * 110}ms` } as React.CSSProperties}
              >
                <SkeletonBlock delayMs={i * 75} className="h-24 w-full sm:h-28" />
                <div className="p-5 space-y-3">
                  <SkeletonBlock delayMs={i * 75 + 40} className="h-3.5 w-28 rounded" />
                  <SkeletonBlock delayMs={i * 75 + 70} className="h-6 w-4/5 rounded-lg" />
                  <SkeletonBlock delayMs={i * 75 + 100} className="h-4 w-full rounded" />
                  <div className="flex gap-2 pt-1">
                    <SkeletonBlock delayMs={i * 75 + 130} className="h-6 w-16 rounded-full" />
                    <SkeletonBlock delayMs={i * 75 + 150} className="h-6 w-20 rounded-full" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </SkeletonRevealScope>
  );
}

export function SearchPageAnimatedSkeleton() {
  return (
    <SkeletonRevealScope className="sm:pb-14">
      <section className="relative overflow-hidden bg-[#0F2E12] px-4 pb-10 pt-5 text-white sm:px-6 sm:pb-20 sm:pt-9 lg:px-8">
        <div
          aria-hidden="true"
          data-sr-parallax="0.26"
          className="pointer-events-none absolute -inset-y-10 inset-x-0"
          style={{
            backgroundImage:
              "radial-gradient(circle at 82% 28%, rgba(169,199,139,0.16) 0%, transparent 45%), linear-gradient(135deg, #0F2E12 0%, #153818 58%, #245A1F 100%)",
          }}
        />
        <div data-sr="up" className="relative mx-auto max-w-7xl space-y-2.5">
          <SkeletonIdleStatusPill label="Indexing study passages" />
          <SkeletonBlock dark delayMs={60} className="h-8 w-64 rounded-xl sm:h-10 sm:w-80" />
          <SkeletonBlock dark delayMs={120} className="h-4 w-72 max-w-full rounded-lg" />
        </div>
      </section>

      <div className="relative z-10 -mt-5 w-full max-w-full sm:mx-auto sm:-mt-12 sm:max-w-7xl sm:px-6 lg:px-8">
        <div className="rounded-t-[26px] border-t border-[#ddead1] bg-white px-4 pb-10 pt-5 shadow-sheet sm:rounded-3xl sm:border sm:p-8 sm:shadow-card space-y-6">
          <div
            data-sr="up"
            className="pq-sticky-search rounded-2xl border border-[#ddead1] bg-[#F8FAF6] p-4 space-y-3 sm:rounded-3xl sm:p-5"
          >
            <SkeletonBlock delayMs={30} className="h-12 w-full rounded-xl" />
            <div className="flex gap-2 overflow-hidden">
              {[0, 1, 2, 3].map((i) => (
                <SkeletonBlock
                  key={i}
                  delayMs={70 + i * 45}
                  className="h-7 w-24 shrink-0 rounded-full"
                />
              ))}
            </div>
          </div>

          <div
            data-sr-group=""
            data-sr="up"
            data-sr-stagger="65"
            className="space-y-4"
          >
            {[0, 1, 2].map((i) => (
              <div
                key={i}
                data-sr-item=""
                className="pq-skeleton-idle-card rounded-3xl border border-[#ddead1] bg-white p-5 shadow-news space-y-3"
                style={{ "--sk-delay": `${i * 120}ms` } as React.CSSProperties}
              >
                <SkeletonBlock delayMs={i * 80} className="h-5 w-52 rounded-lg" />
                <SkeletonBlock delayMs={i * 80 + 50} className="h-14 w-full rounded-xl" />
                <SkeletonBlock delayMs={i * 80 + 90} className="h-14 w-full rounded-xl" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </SkeletonRevealScope>
  );
}

export function PracticeCenterAnimatedSkeleton() {
  return (
    <SkeletonRevealScope>
      <section className="relative overflow-hidden bg-[#0F2E12] px-4 pb-12 pt-6 text-white sm:px-6 sm:pb-18 sm:pt-9 lg:px-8">
        <div
          aria-hidden="true"
          data-sr-parallax="0.26"
          className="pointer-events-none absolute -inset-y-10 inset-x-0"
          style={{
            backgroundImage:
              "radial-gradient(circle at 80% 24%, rgba(169,199,139,0.16) 0%, transparent 45%), linear-gradient(135deg, #0F2E12 0%, #173F1A 60%, #245A1F 100%)",
          }}
        />
        <div data-sr="up" className="relative mx-auto max-w-7xl space-y-2.5">
          <SkeletonIdleStatusPill label="Loading practice center" />
          <SkeletonBlock dark delayMs={60} className="h-9 w-64 rounded-xl" />
          <SkeletonBlock dark delayMs={120} className="h-4 w-80 max-w-full rounded-lg" />
        </div>
      </section>

      <div className="mx-auto -mt-5 grid max-w-7xl grid-cols-1 gap-5 rounded-t-[26px] bg-[#FCFDFB] px-4 pb-12 pt-5 sm:-mt-10 sm:bg-transparent sm:px-6 lg:grid-cols-12 lg:px-8">
        <div
          data-sr="left"
          className="pq-skeleton-idle-card rounded-3xl border border-[#ddead1] bg-white p-6 shadow-card space-y-4 lg:col-span-7"
        >
          <SkeletonBlock delayMs={40} className="h-6 w-48 rounded-lg" />
          <SkeletonBlock delayMs={90} className="h-32 w-full rounded-2xl" />
          <SkeletonBlock delayMs={140} className="h-24 w-full rounded-2xl" />
          <SkeletonBlock delayMs={190} className="h-12 w-44 rounded-xl" />
        </div>

        <div
          data-sr-group=""
          data-sr="right"
          data-sr-stagger="75"
          className="space-y-5 lg:col-span-5"
        >
          <div
            data-sr-item=""
            className="pq-skeleton-idle-card rounded-3xl border border-[#ddead1] bg-white p-6 shadow-card space-y-3"
          >
            <SkeletonBlock delayMs={80} className="h-6 w-44 rounded-lg" />
            <SkeletonBlock delayMs={130} className="h-24 w-full rounded-2xl" />
            <SkeletonBlock delayMs={180} className="h-11 w-full rounded-xl" />
          </div>
          <div
            data-sr-item=""
            className="pq-skeleton-idle-card rounded-3xl border border-[#ddead1] bg-white p-6 shadow-card space-y-3"
          >
            <SkeletonBlock delayMs={140} className="h-6 w-40 rounded-lg" />
            <SkeletonBlock delayMs={190} className="h-20 w-full rounded-2xl" />
          </div>
        </div>
      </div>
    </SkeletonRevealScope>
  );
}

export function ChallengeAnimatedSkeleton() {
  return (
    <SkeletonRevealScope>
      <section className="relative overflow-hidden bg-[#0F2E12] px-4 pb-12 pt-6 text-white sm:px-6 sm:pb-18 sm:pt-9 lg:px-8">
        <div
          aria-hidden="true"
          data-sr-parallax="0.26"
          className="pointer-events-none absolute -inset-y-10 inset-x-0"
          style={{
            backgroundImage:
              "radial-gradient(circle at 82% 24%, rgba(169,199,139,0.16) 0%, transparent 45%), linear-gradient(135deg, #0F2E12 0%, #173F1A 60%, #245A1F 100%)",
          }}
        />
        <div data-sr="up" className="relative mx-auto max-w-7xl space-y-2.5">
          <SkeletonIdleStatusPill label="Loading timed challenges" />
          <SkeletonBlock dark delayMs={60} className="h-9 w-64 rounded-xl" />
          <SkeletonBlock dark delayMs={110} className="h-4 w-72 max-w-full rounded-lg" />
        </div>
      </section>

      <div className="mx-auto -mt-5 grid max-w-7xl grid-cols-1 gap-5 rounded-t-[26px] bg-[#FCFDFB] px-4 pb-12 pt-5 sm:-mt-10 sm:bg-transparent sm:px-6 lg:grid-cols-12 lg:px-8">
        <div
          data-sr="left"
          className="pq-skeleton-idle-card rounded-3xl border border-[#ddead1] bg-white p-6 shadow-card space-y-4 lg:col-span-6"
        >
          <SkeletonBlock delayMs={50} className="h-6 w-44 rounded-lg" />
          <SkeletonBlock delayMs={100} className="h-12 w-full rounded-xl" />
          <SkeletonBlock delayMs={150} className="h-28 w-full rounded-2xl" />
          <SkeletonBlock delayMs={200} className="h-12 w-44 rounded-xl" />
        </div>

        <div
          data-sr="right"
          className="pq-skeleton-idle-card rounded-3xl border border-[#ddead1] bg-white p-6 shadow-card space-y-3 lg:col-span-6"
        >
          <SkeletonBlock delayMs={70} className="h-6 w-48 rounded-lg" />
          {[0, 1, 2, 3, 4].map((i) => (
            <SkeletonBlock
              key={i}
              delayMs={110 + i * 55}
              className="h-12 w-full rounded-xl"
            />
          ))}
        </div>
      </div>
    </SkeletonRevealScope>
  );
}

export function AccountAnimatedSkeleton() {
  return (
    <SkeletonRevealScope>
      <section className="relative overflow-hidden bg-[#0F2E12] px-4 pb-12 pt-6 text-white sm:px-6 sm:pb-18 sm:pt-9 lg:px-8">
        <div
          aria-hidden="true"
          data-sr-parallax="0.24"
          className="pointer-events-none absolute -inset-y-10 inset-x-0"
          style={{
            backgroundImage:
              "radial-gradient(circle at 82% 24%, rgba(169,199,139,0.18) 0%, transparent 45%), linear-gradient(135deg, #0F2E12 0%, #173F1A 60%, #245A1F 100%)",
          }}
        />
        <div data-sr="up" className="relative mx-auto max-w-7xl space-y-2.5">
          <SkeletonIdleStatusPill label="Loading account profile" />
          <SkeletonBlock dark delayMs={60} className="h-9 w-52 rounded-xl" />
          <SkeletonBlock dark delayMs={110} className="h-4 w-72 max-w-full rounded-lg" />
        </div>
      </section>

      <div className="mx-auto -mt-5 grid max-w-7xl grid-cols-1 gap-5 rounded-t-[26px] bg-[#FCFDFB] px-4 pb-12 pt-5 sm:-mt-10 sm:bg-transparent sm:px-6 lg:grid-cols-12 lg:px-8">
        <div
          data-sr="up"
          className="pq-skeleton-idle-card rounded-3xl border border-[#ddead1] bg-white p-6 shadow-card space-y-4 lg:col-span-7"
        >
          <SkeletonBlock delayMs={50} className="h-6 w-40 rounded-lg" />
          <SkeletonBlock delayMs={90} className="h-16 w-full rounded-2xl" />
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <SkeletonBlock delayMs={130} className="h-11 w-full rounded-xl" />
            <SkeletonBlock delayMs={160} className="h-11 w-full rounded-xl" />
          </div>
          <SkeletonBlock delayMs={200} className="h-11 w-36 rounded-xl" />
        </div>

        <div
          data-sr="right"
          className="pq-skeleton-idle-card rounded-3xl border border-[#ddead1] bg-white p-6 shadow-card space-y-4 lg:col-span-5"
        >
          <SkeletonBlock delayMs={80} className="h-6 w-44 rounded-lg" />
          <SkeletonBlock delayMs={140} className="h-28 w-full rounded-2xl" />
          <SkeletonBlock delayMs={190} className="h-20 w-full rounded-2xl" />
        </div>
      </div>
    </SkeletonRevealScope>
  );
}

export function AdminWorkspaceSkeleton({
  rows = 3,
}: {
  rows?: number;
}) {
  return (
    <SkeletonRevealScope className="space-y-4">
      <div
        data-sr="up"
        className="pq-skeleton-idle-card rounded-3xl border border-[#ddead1] bg-white p-5 shadow-card space-y-4 sm:p-6"
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="space-y-2">
            <SkeletonIdleStatusPill
              dark={false}
              label="Loading admin workspace"
            />
            <SkeletonBlock delayMs={50} className="h-7 w-56 rounded-xl" />
          </div>
          <div className="flex gap-2">
            <SkeletonBlock delayMs={90} className="h-10 w-32 rounded-xl" />
            <SkeletonBlock delayMs={120} className="h-10 w-32 rounded-xl" />
          </div>
        </div>
        <div className="flex gap-3 overflow-hidden pt-1">
          {[0, 1, 2, 3, 4].map((i) => (
            <SkeletonBlock
              key={i}
              delayMs={80 + i * 40}
              className="h-7 w-24 shrink-0 rounded-lg"
            />
          ))}
        </div>
      </div>

      <div
        data-sr-group=""
        data-sr="up"
        data-sr-stagger="65"
        className="space-y-3.5"
      >
        {Array.from({ length: rows }).map((_, i) => (
          <div
            key={i}
            data-sr-item=""
            className="pq-skeleton-idle-card rounded-3xl border border-[#ddead1] bg-white p-5 shadow-card space-y-3 sm:p-6"
            style={{ "--sk-delay": `${i * 120}ms` } as React.CSSProperties}
          >
            <div className="flex items-center justify-between gap-3">
              <SkeletonBlock delayMs={i * 75} className="h-6 w-60 max-w-[70%] rounded-lg" />
              <SkeletonBlock delayMs={i * 75 + 40} className="h-6 w-20 rounded-full" />
            </div>
            <SkeletonBlock delayMs={i * 75 + 70} className="h-4 w-72 max-w-full rounded" />
            <div className="flex flex-wrap gap-2 pt-1">
              <SkeletonBlock delayMs={i * 75 + 100} className="h-9 w-20 rounded-xl" />
              <SkeletonBlock delayMs={i * 75 + 120} className="h-9 w-24 rounded-xl" />
              <SkeletonBlock delayMs={i * 75 + 140} className="h-9 w-24 rounded-xl" />
            </div>
          </div>
        ))}
      </div>
    </SkeletonRevealScope>
  );
}
