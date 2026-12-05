import { Suspense } from "react";
import type { Metadata } from "next";
import { AdminLabelsClient } from "@/components/admin/AdminManagementClients";
import { loadAdminLabelsData } from "@/lib/data/admin-loader";

export const metadata: Metadata = {
  title: "Categories & Tags",
};

async function LabelsContent() {
  const data = await loadAdminLabelsData();
  return (
    <AdminLabelsClient
      isPreviewMode={data.isPreviewMode}
      categories={data.categories}
      subjects={data.subjects}
      tags={data.tags}
    />
  );
}

export default function AdminLabelsPage() {
  return (
    <Suspense fallback={<div className="h-72 animate-pulse rounded-3xl bg-white" />}>
      <LabelsContent />
    </Suspense>
  );
}
