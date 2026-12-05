import { Suspense } from "react";
import type { Metadata } from "next";
import { ModuleReaderClient } from "@/components/study/ModuleReaderClient";
import { loadReaderModuleData } from "@/lib/data/study";

export const metadata: Metadata = {
  title: "Module Reader",
};

async function StudyReaderContent({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ s?: string; view?: string }>;
}) {
  const [{ slug }, query] = await Promise.all([params, searchParams]);
  const { module, isPreviewMode } = await loadReaderModuleData(slug);

  return (
    <ModuleReaderClient
      module={module}
      initialSectionId={query.s}
      initialViewMode={query.view === "cards" ? "cards" : "full"}
      isPreviewMode={isPreviewMode}
    />
  );
}

function StudyReaderSkeleton() {
  return (
    <div className="w-full max-w-full overflow-x-clip bg-[#EEF3E9]/55 pb-14">
      <div className="bg-[#0F2E12] px-4 pb-10 pt-5 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <div className="h-52 animate-pulse rounded-3xl bg-[#163B19]" />
        </div>
      </div>
      <div className="mx-auto mt-4 grid max-w-6xl grid-cols-1 gap-4 px-4 sm:-mt-5 sm:px-6 lg:grid-cols-12 lg:gap-6 lg:px-8">
        <div className="h-48 animate-pulse rounded-3xl bg-white lg:col-span-4" />
        <div className="h-96 animate-pulse rounded-3xl bg-white lg:col-span-8" />
      </div>
    </div>
  );
}

export default function StudyReaderPage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ s?: string; view?: string }>;
}) {
  return (
    <Suspense fallback={<StudyReaderSkeleton />}>
      <StudyReaderContent params={params} searchParams={searchParams} />
    </Suspense>
  );
}
