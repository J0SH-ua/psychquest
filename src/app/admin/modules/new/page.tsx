import { Suspense } from "react";
import type { Metadata } from "next";
import { NewModuleClient } from "@/components/admin/NewModuleClient";
import { PsychQuestLogoLoader } from "@/components/ui/PsychQuestLogo";
import { loadAdminLabelsData } from "@/lib/data/admin-loader";

export const metadata: Metadata = {
  title: "Upload or Create Module",
};

async function NewModuleContent({
  searchParams,
}: {
  searchParams: Promise<{ mode?: string }>;
}) {
  const [labels, sp] = await Promise.all([loadAdminLabelsData(), searchParams]);
  const catMap = new Map(labels.categories.map((c) => [c.id, c.name]));
  const subjects = labels.subjects.map((s) => ({
    id: s.id,
    name: s.name,
    categoryName: catMap.get(s.category_id),
  }));

  const initialMode = sp.mode === "blank" ? "blank" : "upload";

  return (
    <NewModuleClient
      isPreviewMode={labels.isPreviewMode}
      initialMode={initialMode}
      subjects={subjects}
    />
  );
}

export default function AdminNewModulePage({
  searchParams,
}: {
  searchParams: Promise<{ mode?: string }>;
}) {
  return (
    <Suspense
      fallback={
        <PsychQuestLogoLoader
          label="Preparing Module Uploader"
          sublabel="Loading subject taxonomy and editor tools"
        />
      }
    >
      <NewModuleContent searchParams={searchParams} />
    </Suspense>
  );
}
