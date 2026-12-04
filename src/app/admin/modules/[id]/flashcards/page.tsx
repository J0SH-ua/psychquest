import { Suspense } from "react";
import { InDevelopment } from "@/components/layout/InDevelopment";
import { AdminModuleSubRoutes } from "@/lib/nav-data";

async function AdminModuleFlashcardsContent({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return (
    <InDevelopment
      compact
      sectionLabel="Module Workspace"
      pageTitle="Manual Flashcards"
      routeBadge={`/admin/modules/${id}/flashcards`}
      subRoutes={AdminModuleSubRoutes(id).map((r) => ({
        label: r.name,
        href: r.link,
        active: r.name === "Flashcards",
      }))}
    />
  );
}

export default function AdminModuleFlashcardsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <Suspense
      fallback={
        <InDevelopment
          compact
          sectionLabel="Module Workspace"
          pageTitle="Manual Flashcards"
          routeBadge="/admin/modules/[id]/flashcards"
        />
      }
    >
      <AdminModuleFlashcardsContent params={params} />
    </Suspense>
  );
}
