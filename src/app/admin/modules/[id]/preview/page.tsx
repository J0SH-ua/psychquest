import { Suspense } from "react";
import { InDevelopment } from "@/components/layout/InDevelopment";
import { AdminModuleSubRoutes } from "@/lib/nav-data";

async function AdminModulePreviewContent({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return (
    <InDevelopment
      compact
      sectionLabel="Module Workspace"
      pageTitle="Module Student Preview"
      routeBadge={`/admin/modules/${id}/preview`}
      subRoutes={AdminModuleSubRoutes(id).map((r) => ({
        label: r.name,
        href: r.link,
        active: r.name === "Preview",
      }))}
    />
  );
}

export default function AdminModulePreviewPage({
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
          pageTitle="Module Student Preview"
          routeBadge="/admin/modules/[id]/preview"
        />
      }
    >
      <AdminModulePreviewContent params={params} />
    </Suspense>
  );
}
