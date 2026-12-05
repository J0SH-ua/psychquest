import { Suspense } from "react";
import type { Metadata } from "next";
import { NewModuleClient } from "@/components/admin/NewModuleClient";
import { requireAdminViewer } from "@/lib/data/dashboard";

export const metadata: Metadata = {
  title: "New Module",
};

async function NewModuleContent() {
  const viewer = await requireAdminViewer();
  return <NewModuleClient isPreviewMode={viewer.isPreviewMode} />;
}

export default function AdminNewModulePage() {
  return (
    <Suspense fallback={<div className="h-64 animate-pulse rounded-3xl bg-white" />}>
      <NewModuleContent />
    </Suspense>
  );
}
