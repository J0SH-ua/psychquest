import { Suspense } from "react";
import { InDevelopment } from "@/components/layout/InDevelopment";
import { AdminModuleSubRoutes } from "@/lib/nav-data";

async function AdminModuleEditContent({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return (
    <InDevelopment
      compact
      sectionLabel="Module Workspace"
      pageTitle="Module Editor"
      routeBadge={`/admin/modules/${id}/edit`}
      subRoutes={AdminModuleSubRoutes(id).map((r) => ({
        label: r.name,
        href: r.link,
        active: r.name === "Editor",
      }))}
    />
  );
}

export default function AdminModuleEditPage({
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
          pageTitle="Module Editor"
          routeBadge="/admin/modules/[id]/edit"
        />
      }
    >
      <AdminModuleEditContent params={params} />
    </Suspense>
  );
}
