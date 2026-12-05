import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ChevronRight } from "lucide-react";
import { SearchPageClient } from "@/components/study/SearchPageClient";
import { loadSearchPageData } from "@/lib/data/study";

export const metadata: Metadata = {
  title: "Search Modules & Key Terms",
};

async function SearchPageBody({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const params = await searchParams;
  const data = await loadSearchPageData(params.q);

  return (
    <div className="w-full max-w-full overflow-x-clip sm:pb-14">
      {/* HERO BANNER - Pattern 6: Parallax */}
      <section className="relative overflow-hidden bg-[#0F2E12] px-4 pb-10 pt-5 text-white sm:px-6 sm:pb-20 sm:pt-9 lg:px-8">
        <div
          aria-hidden="true"
          data-sr-parallax="0.28"
          className="pointer-events-none absolute -inset-y-10 inset-x-0"
          style={{
            backgroundImage:
              "radial-gradient(circle at 82% 28%, rgba(169,199,139,0.16) 0%, transparent 45%), linear-gradient(135deg, #0F2E12 0%, #153818 58%, #245A1F 100%)",
          }}
        />

        <div className="relative mx-auto flex max-w-7xl flex-wrap items-end justify-between gap-4">
          <div className="min-w-0 max-w-2xl">
            <div className="flex flex-wrap items-center gap-1 text-[11px] font-semibold uppercase tracking-[0.08em] text-[#A9C78B] sm:text-xs">
              <Link href="/study" className="hover:underline">
                Study Center
              </Link>
              <ChevronRight
                className="h-3.5 w-3.5 opacity-75"
                strokeWidth={2}
                aria-hidden="true"
              />
              <span className="text-[#DCEBCA]">Content Search</span>
            </div>

            <h1 className="mt-2 text-2xl font-bold text-white sm:text-3xl lg:text-[2rem]">
              Search modules &amp; key terms
            </h1>
            <p className="mt-1.5 text-xs leading-relaxed text-[#CFE1B9]/90 sm:text-sm">
              Find concepts, bolded definitions, and reading sections across
              your published psychology curriculum.
            </p>
          </div>

          <Link
            href="/study"
            className="inline-flex min-h-10 shrink-0 items-center gap-2 rounded-xl border border-white/15 bg-[#163B19] px-3.5 py-2 text-xs font-semibold text-[#DCEBCA] transition-colors hover:bg-[#245A1F] hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
            <span>Back to Library</span>
          </Link>
        </div>
      </section>

      {/* ELEVATED ROUNDED SHEET */}
      <div className="relative z-10 -mt-5 w-full max-w-full sm:mx-auto sm:-mt-12 sm:max-w-7xl sm:px-6 lg:px-8">
        <div className="min-w-0 w-full max-w-full rounded-t-[26px] border-t border-[#ddead1] bg-white px-4 pb-10 pt-5 shadow-sheet sm:rounded-3xl sm:border sm:p-8 sm:shadow-card">
          <SearchPageClient data={data} />
        </div>
      </div>
    </div>
  );
}

function SearchPageSkeleton() {
  return (
    <div className="w-full max-w-full overflow-x-clip sm:pb-14">
      <div className="h-36 bg-[#0F2E12] sm:h-48" />
      <div className="-mt-5 rounded-t-[26px] border-t border-[#ddead1] bg-white p-4 sm:mx-auto sm:-mt-12 sm:max-w-7xl sm:rounded-3xl sm:border sm:p-8">
        <div className="h-28 animate-pulse rounded-2xl bg-[#EEF3E9]" />
        <div className="mt-6 h-64 animate-pulse rounded-3xl bg-[#EEF3E9]" />
      </div>
    </div>
  );
}

export default function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  return (
    <Suspense fallback={<SearchPageSkeleton />}>
      <SearchPageBody searchParams={searchParams} />
    </Suspense>
  );
}
