import { Suspense } from "react";
import type { Metadata } from "next";
import { ModuleAssessmentClient } from "@/components/admin/ModuleAssessmentClient";
import { loadAdminQuestionsData } from "@/lib/data/admin-loader";

export const metadata: Metadata = {
  title: "Module Flashcards",
};

async function FlashcardsAdminContent({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const data = await loadAdminQuestionsData(id);
  return <ModuleAssessmentClient data={data} initialSection="flashcards" />;
}

export default function AdminModuleFlashcardsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <Suspense fallback={<div className="h-72 animate-pulse rounded-3xl bg-white" />}>
      <FlashcardsAdminContent params={params} />
    </Suspense>
  );
}
