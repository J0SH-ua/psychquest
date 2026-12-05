import { Suspense } from "react";
import type { Metadata } from "next";
import { PracticeCenterClient } from "@/components/practice/PracticeCenterClient";
import { loadPracticeCenterData } from "@/lib/data/practice";

export const metadata: Metadata = {
  title: "Practice Center",
};

async function PracticePageContent({
  searchParams,
}: {
  searchParams: Promise<{ module?: string }>;
}) {
  const [params, data] = await Promise.all([
    searchParams,
    loadPracticeCenterData(),
  ]);

  return (
    <PracticeCenterClient data={data} initialModuleParam={params.module} />
  );
}

function PracticePageSkeleton() {
  return (
    <div className="w-full max-w-full overflow-x-clip">
      <div className="bg-[#0F2E12] px-4 pb-12 pt-6 sm:px-6 sm:pb-18 sm:pt-9 lg:px-8">
        <div className="mx-auto max-w-7xl space-y-3">
          <div className="h-4 w-28 animate-pulse rounded bg-[#245A1F]" />
          <div className="h-9 w-64 animate-pulse rounded-xl bg-[#173F1A]" />
          <div className="h-4 w-80 max-w-full animate-pulse rounded bg-[#173F1A]" />
        </div>
      </div>
      <div className="mx-auto -mt-5 grid max-w-7xl grid-cols-1 gap-5 rounded-t-[26px] bg-[#FCFDFB] px-4 pb-12 pt-5 sm:-mt-10 sm:bg-transparent sm:px-6 lg:grid-cols-12 lg:px-8">
        <div className="h-96 animate-pulse rounded-3xl bg-white lg:col-span-7" />
        <div className="space-y-5 lg:col-span-5">
          <div className="h-56 animate-pulse rounded-3xl bg-white" />
          <div className="h-44 animate-pulse rounded-3xl bg-white" />
        </div>
      </div>
    </div>
  );
}

export default function PracticePage({
  searchParams,
}: {
  searchParams: Promise<{ module?: string }>;
}) {
  return (
    <Suspense fallback={<PracticePageSkeleton />}>
      <PracticePageContent searchParams={searchParams} />
    </Suspense>
  );
}
