import { Suspense } from "react";
import { InDevelopment } from "@/components/layout/InDevelopment";
import { AdminModuleSubRoutes } from "@/lib/nav-data";

async function AdminModuleQuestionsContent({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return (
    <InDevelopment
      compact
      sectionLabel="Module Workspace"
      pageTitle="Manual Questions"
      routeBadge={`/admin/modules/${id}/questions`}
      subRoutes={AdminModuleSubRoutes(id).map((r) => ({
        label: r.name,
        href: r.link,
        active: r.name === "Questions",
      }))}
    />
  );
}

export default function AdminModuleQuestionsPage({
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
          pageTitle="Manual Questions"
          routeBadge="/admin/modules/[id]/questions"
        />
      }
    >
      <AdminModuleQuestionsContent params={params} />
    </Suspense>
  );
}
