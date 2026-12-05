"use client";

import React from "react";
import { RouteSkeletonGate } from "@/components/ui/NavigationFeedback";

/**
 * Keeps loading placeholders in route-skeleton tracking without applying the
 * content-panel entrance choreography to the placeholders themselves.
 */
export function SkeletonScope({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <RouteSkeletonGate>
      <div
        role="status"
        aria-live="polite"
        aria-busy="true"
        className={`w-full max-w-full overflow-x-clip ${className}`}
      >
        {children}
      </div>
    </RouteSkeletonGate>
  );
}

export function SkeletonBlock({
  dark = false,
  className = "",
}: {
  dark?: boolean;
  className?: string;
}) {
  return (
    <div
      aria-hidden="true"
      className={`${dark ? "pq-skeleton-dark" : "pq-skeleton"} ${className}`}
    />
  );
}

/** Static placeholder bar used for progress and tab tracks. */
export function SkeletonTrackRunner({
  dark = false,
  className = "h-1.5 w-full",
}: {
  dark?: boolean;
  className?: string;
}) {
  return <SkeletonBlock dark={dark} className={`rounded-full ${className}`} />;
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
          ? "border-white/12 bg-[#163B19]/85 text-[#DCEBCA]"
          : "border-[#c7ddb5] bg-[#EEF3E9] text-[#245A1F]"
      }`}
    >
      <span aria-hidden="true" className="inline-flex items-center gap-1">
        {[0, 1, 2].map((index) => (
          <span
            key={index}
            className={`h-1.5 w-1.5 rounded-full ${
              dark ? "bg-[#9BE086]" : "bg-[#3F7A2E]"
            }`}
          />
        ))}
      </span>
      <span>{label}</span>
    </div>
  );
}

export function DashboardPageSkeleton() {
  return (
    <SkeletonScope className="sm:pb-14">
      {/* Dashboard hero loading placeholder */}
      <section className="relative overflow-hidden bg-[#0F2E12] px-4 pb-10 pt-5 text-white sm:px-6 sm:pb-20 sm:pt-9 lg:px-8">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-y-10 inset-x-0"
          style={{
            backgroundImage:
              "radial-gradient(circle at 82% 30%, rgba(169,199,139,0.16) 0%, transparent 44%), linear-gradient(135deg, #0F2E12 0%, #153818 56%, #245A1F 100%)",
          }}
        />
        <div
          className="relative mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4"
        >
          <div className="space-y-2.5">
            <SkeletonIdleStatusPill label="Loading dashboard" />
            <SkeletonBlock dark className="h-8 w-64 rounded-xl sm:h-10 sm:w-80" />
            <SkeletonBlock dark className="h-4 w-52 rounded-lg sm:w-72" />
          </div>
          <SkeletonBlock dark className="h-10 w-36 rounded-xl" />
        </div>
      </section>

      <div className="relative z-10 -mt-5 w-full max-w-full sm:mx-auto sm:-mt-12 sm:max-w-7xl sm:px-6 lg:px-8">
        <div className="rounded-t-[26px] border-t border-[#ddead1] bg-white px-4 pb-10 pt-5 shadow-sheet sm:rounded-3xl sm:border sm:p-8 sm:shadow-card">
          {/* Dashboard overview loading placeholder */}
          <div className="grid grid-cols-1 gap-6 md:grid-cols-12">
            <div className="space-y-4 md:col-span-7">
              <SkeletonBlock className="h-7 w-3/4 rounded-xl" />
              <SkeletonBlock className="h-4 w-full rounded-lg" />
              <SkeletonTrackRunner />
              <div
                className="grid grid-cols-4 gap-2 pt-2 sm:gap-3"
              >
                {[0, 1, 2, 3].map((i) => (
                  <div
                    key={i}
                    className="rounded-xl border border-[#EEF3E9] bg-[#F8FAF6] p-3"
                  >
                    <SkeletonBlock className="h-3 w-12 rounded" />
                    <SkeletonBlock className="mt-2 h-6 w-10 rounded-lg" />
                  </div>
                ))}
              </div>
            </div>

            <div className="hidden md:col-span-5 md:block">
              <div
                className="rounded-2xl border border-[#ddead1] bg-[#F8FAF6] p-5"
              >
                <SkeletonBlock className="h-36 w-full rounded-xl" />
              </div>
            </div>
          </div>

          <hr className="my-6 border-[#EEF3E9] sm:my-8" />

          {/* Two-Column Directory + Sections Skeleton */}
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-8">
            <aside className="hidden lg:col-span-4 lg:block">
              <div className="overflow-hidden rounded-2xl border border-[#ddead1] bg-white p-4 shadow-news space-y-2.5">
                <SkeletonBlock className="h-10 w-full rounded-xl" />
                {[0, 1, 2, 3, 4].map((i) => (
                  <SkeletonBlock
                    key={i}
                    className="h-9 w-full rounded-xl"
                  />
                ))}
              </div>
            </aside>

            <div
              className="space-y-5 lg:col-span-8"
            >
              <div>
                <SkeletonBlock className="h-12 w-full rounded-xl" />
              </div>
              {[0, 1, 2].map((i) => (
                <div
                  key={i}
                  className="rounded-3xl border border-[#ddead1] bg-[#FAFDF8] p-5 space-y-3"
                >
                  <SkeletonBlock className="h-5 w-48 rounded-lg" />
                  <SkeletonBlock className="h-24 w-full rounded-2xl" />
                  <SkeletonTrackRunner />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </SkeletonScope>
  );
}

export function StudyLibraryPageSkeleton() {
  return (
    <SkeletonScope className="sm:pb-14">
      <section className="relative overflow-hidden bg-[#0F2E12] px-4 pb-10 pt-5 text-white sm:px-6 sm:pb-20 sm:pt-9 lg:px-8">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-y-10 inset-x-0"
          style={{
            backgroundImage:
              "radial-gradient(circle at 82% 28%, rgba(169,199,139,0.16) 0%, transparent 45%), linear-gradient(135deg, #0F2E12 0%, #153818 58%, #245A1F 100%)",
          }}
        />
        <div className="relative mx-auto max-w-7xl space-y-2.5">
          <SkeletonIdleStatusPill label="Loading module library" />
          <SkeletonBlock dark className="h-8 w-60 rounded-xl sm:h-10 sm:w-72" />
          <SkeletonBlock dark className="h-4 w-72 max-w-full rounded-lg" />
        </div>
      </section>

      <div className="relative z-10 -mt-5 w-full max-w-full sm:mx-auto sm:-mt-12 sm:max-w-7xl sm:px-6 lg:px-8">
        <div className="rounded-t-[26px] border-t border-[#ddead1] bg-white px-4 pb-10 pt-5 shadow-sheet sm:rounded-3xl sm:border sm:p-8 sm:shadow-card">
          {/* Sticky Search & Filter Skeleton */}
          <div
            className="rounded-2xl border border-[#ddead1] bg-[#F8FAF6] p-4 space-y-3 sm:rounded-3xl sm:p-5"
          >
            <SkeletonBlock className="h-11 w-full rounded-xl" />
            <div className="grid grid-cols-2 gap-2.5 lg:grid-cols-4">
              {[0, 1, 2, 3].map((i) => (
                <SkeletonBlock
                  key={i}
                  className="h-10 w-full rounded-xl"
                />
              ))}
            </div>
            <SkeletonTrackRunner />
          </div>

          {/* Module cards loading placeholder grid */}
          <div
            className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3"
          >
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <div
                key={i}
                className="overflow-hidden rounded-3xl border border-[#ddead1] bg-white shadow-news"
              >
                <SkeletonBlock className="h-24 w-full sm:h-28" />
                <div className="p-5 space-y-3">
                  <SkeletonBlock className="h-3.5 w-28 rounded" />
                  <SkeletonBlock className="h-6 w-4/5 rounded-lg" />
                  <SkeletonBlock className="h-4 w-full rounded" />
                  <div className="flex gap-2 pt-1">
                    <SkeletonBlock className="h-6 w-16 rounded-full" />
                    <SkeletonBlock className="h-6 w-20 rounded-full" />
                  </div>
                  <SkeletonTrackRunner />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </SkeletonScope>
  );
}

export function SearchPageAnimatedSkeleton() {
  return (
    <SkeletonScope className="sm:pb-14">
      <section className="relative overflow-hidden bg-[#0F2E12] px-4 pb-10 pt-5 text-white sm:px-6 sm:pb-20 sm:pt-9 lg:px-8">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-y-10 inset-x-0"
          style={{
            backgroundImage:
              "radial-gradient(circle at 82% 28%, rgba(169,199,139,0.16) 0%, transparent 45%), linear-gradient(135deg, #0F2E12 0%, #153818 58%, #245A1F 100%)",
          }}
        />
        <div className="relative mx-auto max-w-7xl space-y-2.5">
          <SkeletonIdleStatusPill label="Indexing study passages" />
          <SkeletonBlock dark className="h-8 w-64 rounded-xl sm:h-10 sm:w-80" />
          <SkeletonBlock dark className="h-4 w-72 max-w-full rounded-lg" />
        </div>
      </section>

      <div className="relative z-10 -mt-5 w-full max-w-full sm:mx-auto sm:-mt-12 sm:max-w-7xl sm:px-6 lg:px-8">
        <div className="rounded-t-[26px] border-t border-[#ddead1] bg-white px-4 pb-10 pt-5 shadow-sheet sm:rounded-3xl sm:border sm:p-8 sm:shadow-card space-y-6">
          <div
            className="pq-sticky-search rounded-2xl border border-[#ddead1] bg-[#F8FAF6] p-4 space-y-3 sm:rounded-3xl sm:p-5"
          >
            <SkeletonBlock className="h-12 w-full rounded-xl" />
            <div className="flex gap-2 overflow-hidden">
              {[0, 1, 2, 3].map((i) => (
                <SkeletonBlock
                  key={i}
                  className="h-7 w-24 shrink-0 rounded-full"
                />
              ))}
            </div>
            <SkeletonTrackRunner />
          </div>

          <div
            className="space-y-4"
          >
            {[0, 1, 2].map((i) => (
              <div
                key={i}
                className="rounded-3xl border border-[#ddead1] bg-white p-5 shadow-news space-y-3"
              >
                <SkeletonBlock className="h-5 w-52 rounded-lg" />
                <SkeletonBlock className="h-14 w-full rounded-xl" />
                <SkeletonBlock className="h-14 w-full rounded-xl" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </SkeletonScope>
  );
}

export function PracticeCenterAnimatedSkeleton() {
  return (
    <SkeletonScope>
      <section className="relative overflow-hidden bg-[#0F2E12] px-4 pb-12 pt-6 text-white sm:px-6 sm:pb-18 sm:pt-9 lg:px-8">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-y-10 inset-x-0"
          style={{
            backgroundImage:
              "radial-gradient(circle at 80% 24%, rgba(169,199,139,0.16) 0%, transparent 45%), linear-gradient(135deg, #0F2E12 0%, #173F1A 60%, #245A1F 100%)",
          }}
        />
        <div className="relative mx-auto max-w-7xl space-y-2.5">
          <SkeletonIdleStatusPill label="Loading practice center" />
          <SkeletonBlock dark className="h-9 w-64 rounded-xl" />
          <SkeletonBlock dark className="h-4 w-80 max-w-full rounded-lg" />
        </div>
      </section>

      <div className="mx-auto -mt-5 grid max-w-7xl grid-cols-1 gap-5 rounded-t-[26px] bg-[#FCFDFB] px-4 pb-12 pt-5 sm:-mt-10 sm:bg-transparent sm:px-6 lg:grid-cols-12 lg:px-8">
        <div
          className="rounded-3xl border border-[#ddead1] bg-white p-6 shadow-card space-y-4 lg:col-span-7"
        >
          <SkeletonBlock className="h-6 w-48 rounded-lg" />
          <SkeletonBlock className="h-32 w-full rounded-2xl" />
          <SkeletonTrackRunner />
          <SkeletonBlock className="h-24 w-full rounded-2xl" />
          <SkeletonBlock className="h-12 w-44 rounded-xl" />
        </div>

        <div
          className="space-y-5 lg:col-span-5"
        >
          <div
            className="rounded-3xl border border-[#ddead1] bg-white p-6 shadow-card space-y-3"
          >
            <SkeletonBlock className="h-6 w-44 rounded-lg" />
            <SkeletonBlock className="h-24 w-full rounded-2xl" />
            <SkeletonBlock className="h-11 w-full rounded-xl" />
          </div>
          <div
            className="rounded-3xl border border-[#ddead1] bg-white p-6 shadow-card space-y-3"
          >
            <SkeletonBlock className="h-6 w-40 rounded-lg" />
            <SkeletonBlock className="h-20 w-full rounded-2xl" />
          </div>
        </div>
      </div>
    </SkeletonScope>
  );
}

export function ChallengeAnimatedSkeleton() {
  return (
    <SkeletonScope>
      <section className="relative overflow-hidden bg-[#0F2E12] px-4 pb-12 pt-6 text-white sm:px-6 sm:pb-18 sm:pt-9 lg:px-8">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-y-10 inset-x-0"
          style={{
            backgroundImage:
              "radial-gradient(circle at 82% 24%, rgba(169,199,139,0.16) 0%, transparent 45%), linear-gradient(135deg, #0F2E12 0%, #173F1A 60%, #245A1F 100%)",
          }}
        />
        <div className="relative mx-auto max-w-7xl space-y-2.5">
          <SkeletonIdleStatusPill label="Loading timed challenges" />
          <SkeletonBlock dark className="h-9 w-64 rounded-xl" />
          <SkeletonBlock dark className="h-4 w-72 max-w-full rounded-lg" />
        </div>
      </section>

      <div className="mx-auto -mt-5 grid max-w-7xl grid-cols-1 gap-5 rounded-t-[26px] bg-[#FCFDFB] px-4 pb-12 pt-5 sm:-mt-10 sm:bg-transparent sm:px-6 lg:grid-cols-12 lg:px-8">
        <div
          className="rounded-3xl border border-[#ddead1] bg-white p-6 shadow-card space-y-4 lg:col-span-6"
        >
          <SkeletonBlock className="h-6 w-44 rounded-lg" />
          <SkeletonBlock className="h-12 w-full rounded-xl" />
          <SkeletonBlock className="h-28 w-full rounded-2xl" />
          <SkeletonBlock className="h-12 w-44 rounded-xl" />
        </div>

        <div
          className="rounded-3xl border border-[#ddead1] bg-white p-6 shadow-card space-y-3 lg:col-span-6"
        >
          <SkeletonBlock className="h-6 w-48 rounded-lg" />
          <SkeletonTrackRunner />
          {[0, 1, 2, 3, 4].map((i) => (
            <SkeletonBlock
              key={i}
              className="h-12 w-full rounded-xl"
            />
          ))}
        </div>
      </div>
    </SkeletonScope>
  );
}

export function LeaderboardAnimatedSkeleton() {
  return (
    <RouteSkeletonGate>
      <div
        role="status"
        aria-busy="true"
        aria-label="Loading leaderboard"
        className="w-full max-w-full overflow-x-clip pb-12"
      >
      <div className="bg-[#0F2E12] pb-12 pt-6 text-white sm:pb-16 sm:pt-9">
        <div className="mx-auto max-w-6xl space-y-3.5 px-4 sm:px-6 lg:px-8">
          <div className="pq-skeleton-dark h-4 w-36 rounded-full" />
          <div className="pq-skeleton-dark h-7 w-32 rounded-full" />
          <div className="pq-skeleton-dark h-10 w-56 max-w-full rounded-2xl" />
          <div className="pq-skeleton-dark h-4 w-96 max-w-full rounded-lg" />
        </div>
      </div>

      <div className="relative z-10 mx-auto -mt-5 max-w-3xl px-4 sm:-mt-7 sm:px-6 lg:px-8">
        <div className="space-y-6 rounded-3xl border border-[#ddead1] bg-white p-5 shadow-card sm:p-7">
          {/* Header + Period Tabs */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="space-y-2">
              <div className="pq-skeleton h-6 w-40 rounded-xl" />
              <div className="pq-skeleton h-3.5 w-52 rounded-lg" />
            </div>
            <div className="pq-skeleton h-10 w-44 rounded-xl" />
          </div>

          {/* Top 3 Podium Skeleton */}
          <div className="grid grid-cols-3 items-end gap-2.5 rounded-2xl border border-[#EEF3E9] bg-[#F8FAF6] p-4 pt-6 sm:gap-4 sm:p-5">
            <div className="flex flex-col items-center gap-2">
              <div className="pq-skeleton h-10 w-10 rounded-full" />
              <div className="pq-skeleton h-3 w-16 rounded-md" />
              <div className="pq-skeleton h-16 w-full rounded-t-2xl" />
            </div>
            <div className="flex flex-col items-center gap-2">
              <div className="pq-skeleton h-12 w-12 rounded-full" />
              <div className="pq-skeleton h-3.5 w-20 rounded-md" />
              <div className="pq-skeleton h-24 w-full rounded-t-2xl" />
            </div>
            <div className="flex flex-col items-center gap-2">
              <div className="pq-skeleton h-10 w-10 rounded-full" />
              <div className="pq-skeleton h-3 w-16 rounded-md" />
              <div className="pq-skeleton h-14 w-full rounded-t-2xl" />
            </div>
          </div>

          {/* Ranked Rows Skeleton */}
          <div className="space-y-2.5">
            {[1, 2, 3, 4, 5].map((i) => (
              <div
                key={i}
                className="flex items-center justify-between gap-3 rounded-2xl border border-[#EEF3E9] px-4 py-3"
              >
                <div className="flex items-center gap-3">
                  <div className="pq-skeleton h-8 w-8 rounded-full" />
                  <div className="space-y-1.5">
                    <div className="pq-skeleton h-4 w-32 rounded-md" />
                    <div className="pq-skeleton h-3 w-20 rounded-md" />
                  </div>
                </div>
                <div className="pq-skeleton h-5 w-16 rounded-lg" />
              </div>
            ))}
          </div>
        </div>
      </div>
      </div>
    </RouteSkeletonGate>
  );
}

export function AccountAnimatedSkeleton() {
  return (
    <SkeletonScope>
      <section className="relative overflow-hidden bg-[#0F2E12] px-4 pb-12 pt-6 text-white sm:px-6 sm:pb-18 sm:pt-9 lg:px-8">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-y-10 inset-x-0"
          style={{
            backgroundImage:
              "radial-gradient(circle at 82% 24%, rgba(169,199,139,0.18) 0%, transparent 45%), linear-gradient(135deg, #0F2E12 0%, #173F1A 60%, #245A1F 100%)",
          }}
        />
        <div className="relative mx-auto max-w-7xl space-y-2.5">
          <SkeletonIdleStatusPill label="Loading account profile" />
          <SkeletonBlock dark className="h-9 w-52 rounded-xl" />
          <SkeletonBlock dark className="h-4 w-72 max-w-full rounded-lg" />
        </div>
      </section>

      <div className="mx-auto -mt-5 grid max-w-7xl grid-cols-1 gap-5 rounded-t-[26px] bg-[#FCFDFB] px-4 pb-12 pt-5 sm:-mt-10 sm:bg-transparent sm:px-6 lg:grid-cols-12 lg:px-8">
        <div
          className="rounded-3xl border border-[#ddead1] bg-white p-6 shadow-card space-y-4 lg:col-span-7"
        >
          <SkeletonBlock className="h-6 w-40 rounded-lg" />
          <SkeletonBlock className="h-16 w-full rounded-2xl" />
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <SkeletonBlock className="h-11 w-full rounded-xl" />
            <SkeletonBlock className="h-11 w-full rounded-xl" />
          </div>
          <SkeletonBlock className="h-11 w-36 rounded-xl" />
        </div>

        <div
          className="rounded-3xl border border-[#ddead1] bg-white p-6 shadow-card space-y-4 lg:col-span-5"
        >
          <SkeletonBlock className="h-6 w-44 rounded-lg" />
          <SkeletonBlock className="h-28 w-full rounded-2xl" />
          <SkeletonBlock className="h-20 w-full rounded-2xl" />
        </div>
      </div>
    </SkeletonScope>
  );
}

export function AdminWorkspaceSkeleton({
  rows = 3,
}: {
  rows?: number;
}) {
  return (
    <SkeletonScope className="space-y-4">
      <div
        className="rounded-3xl border border-[#ddead1] bg-white p-5 shadow-card space-y-4 sm:p-6"
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="space-y-2">
            <SkeletonIdleStatusPill
              dark={false}
              label="Loading admin workspace"
            />
            <SkeletonBlock className="h-7 w-56 rounded-xl" />
          </div>
          <div className="flex gap-2">
            <SkeletonBlock className="h-10 w-32 rounded-xl" />
            <SkeletonBlock className="h-10 w-32 rounded-xl" />
          </div>
        </div>
        <div className="flex gap-3 overflow-hidden pt-1">
          {[0, 1, 2, 3, 4].map((i) => (
            <SkeletonBlock
              key={i}
              className="h-7 w-24 shrink-0 rounded-lg"
            />
          ))}
        </div>
      </div>

      <div
        className="space-y-3.5"
      >
        {Array.from({ length: rows }).map((_, i) => (
          <div
            key={i}
            className="rounded-3xl border border-[#ddead1] bg-white p-5 shadow-card space-y-3 sm:p-6"
          >
            <div className="flex items-center justify-between gap-3">
              <SkeletonBlock className="h-6 w-60 max-w-[70%] rounded-lg" />
              <SkeletonBlock className="h-6 w-20 rounded-full" />
            </div>
            <SkeletonBlock className="h-4 w-72 max-w-full rounded" />
            <div className="flex flex-wrap gap-2 pt-1">
              <SkeletonBlock className="h-9 w-20 rounded-xl" />
              <SkeletonBlock className="h-9 w-24 rounded-xl" />
              <SkeletonBlock className="h-9 w-24 rounded-xl" />
            </div>
          </div>
        ))}
      </div>
    </SkeletonScope>
  );
}

/**
 * Loading placeholders for internal Suspense boundaries (reader, quiz,
 * flashcards, auth form hydration, file parsing) so logo loading ONLY occurs post-login.
 */
export function ModuleReaderAnimatedSkeleton() {
  return (
    <SkeletonScope className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
      <div className="space-y-5">
        <div className="rounded-3xl border border-[#ddead1] bg-white p-5 shadow-card space-y-3 sm:p-7">
          <SkeletonIdleStatusPill dark={false} label="Opening study module" />
          <SkeletonBlock className="h-8 w-3/4 rounded-xl" />
          <SkeletonBlock className="h-4 w-1/2 rounded-lg" />
          <SkeletonTrackRunner />
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="hidden space-y-2.5 rounded-3xl border border-[#ddead1] bg-white p-4 shadow-news lg:col-span-3 lg:block">
            {[0, 1, 2, 3, 4].map((i) => (
              <SkeletonBlock
                key={i}
                className="h-9 w-full rounded-xl"
              />
            ))}
          </div>

          <div className="rounded-3xl border border-[#ddead1] bg-white p-6 shadow-card space-y-4 lg:col-span-9 sm:p-8">
            <SkeletonBlock className="h-6 w-56 rounded-lg" />
            <SkeletonBlock className="h-4 w-full rounded" />
            <SkeletonBlock className="h-4 w-11/12 rounded" />
            <SkeletonBlock className="h-4 w-4/5 rounded" />
            <SkeletonBlock className="h-32 w-full rounded-2xl" />
          </div>
        </div>
      </div>
    </SkeletonScope>
  );
}

export function CompactStatusSkeleton({
  label = "Loading workspace",
  sublabel,
  compact = false,
  fullScreen = false,
}: {
  label?: string;
  sublabel?: string;
  compact?: boolean;
  fullScreen?: boolean;
}) {
  return (
    <RouteSkeletonGate>
      <div
        role="status"
        aria-live="polite"
        className={`mx-auto flex w-full max-w-xl flex-col items-center justify-center text-center ${
          fullScreen
            ? "min-h-[60dvh] px-4 py-14"
            : compact
              ? "px-4 py-6"
              : "px-4 py-10"
        }`}
      >
      <div className="w-full rounded-3xl border border-[#ddead1] bg-white/95 p-5 shadow-card space-y-3.5 sm:p-6">
        <div className="flex justify-center">
          <SkeletonIdleStatusPill dark={false} label={label} />
        </div>
        {sublabel && (
          <p className="text-xs leading-relaxed text-[#606F49]">{sublabel}</p>
        )}
        <SkeletonTrackRunner className="h-2 w-full" />
        <div className="space-y-2 pt-1">
          <SkeletonBlock className="h-3.5 w-4/5 mx-auto rounded-lg" />
          <SkeletonBlock className="h-3.5 w-3/5 mx-auto rounded-lg" />
        </div>
      </div>
      </div>
    </RouteSkeletonGate>
  );
}
