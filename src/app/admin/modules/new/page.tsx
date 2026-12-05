import { Suspense } from "react";
import type { Metadata } from "next";
import { NewModuleClient } from "@/components/admin/NewModuleClient";
import { AdminWorkspaceSkeleton } from "@/components/ui/AnimatedSkeleton";
import { loadAdminLabelsData } from "@/lib/data/admin-loader";

export const metadata: Metadata = {
  title: "Create Module",
};

async function NewModuleContent() {
  const labels = await loadAdminLabelsData();
  const catMap = new Map(labels.categories.map((c) => [c.id, c.name]));
  const subjects = labels.subjects.map((s) => ({
    id: s.id,
    name: s.name,
    categoryName: catMap.get(s.category_id),
  }));

  return (
    <NewModuleClient
      isPreviewMode={labels.isPreviewMode}
      initialMode="blank"
      subjects={subjects}
    />
  );
}

export default function AdminNewModulePage() {
  return (
    <Suspense fallback={<AdminWorkspaceSkeleton rows={2} />}>
      <NewModuleContent />
    </Suspense>
  );
}
